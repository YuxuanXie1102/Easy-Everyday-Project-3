'use strict';

const DEFAULT_MODEL = 'gpt-6.1-terra';
const operationSchema = {
  type: 'object',
  properties: {
    kind: { type: 'string', enum: ['create', 'read', 'update', 'delete', 'clarify'] },
    section: { type: ['string', 'null'], enum: ['todo', 'note', 'shopping', 'carry', 'confirmation', null] },
    target: { type: ['string', 'null'] },
    targetDate: { type: ['string', 'null'] },
    title: { type: ['string', 'null'] },
    date: { type: ['string', 'null'] },
    time: { type: ['string', 'null'] },
    label: { type: ['string', 'null'] },
    question: { type: ['string', 'null'] },
  },
  required: ['kind', 'section', 'target', 'targetDate', 'title', 'date', 'time', 'label', 'question'],
  additionalProperties: false,
};

function validDate(date) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const parsed = new Date(date + 'T00:00:00Z');
  return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === date;
}

const validTime = time => /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time);

const attempts = new Map();
function allowed(client) {
  const now = Date.now();
  for (const [key, use] of attempts) {
    if (use.until <= now) attempts.delete(key);
  }
  const use = attempts.get(client) ?? { until: now + 60000, count: 0 };
  if (use.count >= 10) return false;
  use.count += 1;
  attempts.set(client, use);
  return true;
}

async function draftTask(input, client) {
  const { message, locale, timeZone, labels, draft } = input ?? {};
  if (typeof message !== 'string' || !message.trim() || message.length > 500 ||
      !Array.isArray(labels) || !labels.length || labels.length > 40 ||
      labels.some(label => typeof label !== 'string' || !label.trim() || label.length > 64)) {
    return { status: 400, body: { error: 'invalid_request' } };
  }
  if (!process.env.OPENAI_API_KEY) return { status: 503, body: { error: 'assistant_unavailable' } };
  if (!allowed(client)) return { status: 429, body: { error: 'too_many_requests' } };

  let today;
  try {
    today = new Intl.DateTimeFormat('sv-SE', { timeZone: timeZone || 'America/Toronto' }).format();
  } catch {
    return { status: 400, body: { error: 'invalid_timezone' } };
  }
  const prior = draft && typeof draft.title === 'string' ? {
    title: draft.title.slice(0, 240),
    section: ['todo','note','shopping','carry','confirmation'].includes(draft.section) ? draft.section : 'todo',
    kind: draft.action === 'create' || !draft.action ? 'create' : 'update',
    date: validDate(draft.date) ? draft.date : null,
    time: validTime(draft.time) ? draft.time : null,
    label: labels.includes(draft.label) ? draft.label : null,
  } : null;
  const language = locale === 'en' ? 'English' : locale === 'zh-TW' ? 'Traditional Chinese' : 'Simplified Chinese';
  try {
    const response = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + process.env.OPENAI_API_KEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || DEFAULT_MODEL,
        store: false,
        max_output_tokens: 2400,
        instructions: [
          'Split every independently actionable item into a separate operation in the original order, including multiple items for the same section or date. Classify each as create, read, update, delete, or clarify. Return proposals only. You do not have access to records and must never claim an action was executed.',
          'Select the section by the meaning of the request, regardless of operation. Sections: note = today sticky reminder (今天记得提醒我、今天别忘了); shopping = things to buy, grocery or supermarket list (下次去超市买牛奶); carry = what to bring when leaving (今天记得带耳机); todo = dated tasks, deadlines, or appointments; confirmation = explicit Confirmation List requests or recurring daily checks, e.g. 每天检查有没有带吃的. A single-day bring request goes to carry.',
          'Specific shopping or carry intent overrides generic reminder phrasing. Do not confuse 带耳机 with buying headphones or looking up their location. For a generic current-day reminder such as 今天记得提醒我做 X, select note. A dated or explicitly timed deadline can be a todo. If the user explicitly names a section, use it.',
          'Choose null section for existing-record requests without a clear section so the app can look across supported sections. For read, update and delete, target is the old item name or short identifying phrase and targetDate is the old date when specified. For listing a section, leave target null. For update, return only explicitly changed fields; title is the new title, date the new date. Never use the new title or date as the old target.',
          'For create, title is the item or task content, and target and targetDate must be null. A correction clearly referring to an unconfirmed create draft remains create, preserving its unchanged values. Do not treat requests to change saved items as draft corrections.',
          'For unsupported sections, requested reminders that explicitly require sending a notification, or instructions with no discernible operation, return a clarification for only that item and keep processing the others.',
          'Keep titles concise and in the language of the input. Answer clarification in ' + language + '.',
          'Resolve relative dates from the supplied local date and time zone; use YYYY-MM-DD. If no date is specified, return null. Use HH:mm for explicit times and null for unspecified times. Never guess a time.',
          'Select an exact existing label from the labels list, or return null if uncertain. Do not invent a label. Set unused fields to null.',
        ].join('\n'),
        input: JSON.stringify({ message, currentDraft: prior, today, timeZone, labels }),
        text: { format: { type: 'json_schema', name: 'easy_everyday_task_draft', strict: true, schema: {type:'object', properties:{operations:{type:'array', items:operationSchema}}, required:['operations'], additionalProperties:false} } },
      }),
      signal: AbortSignal.timeout(25000),
    });
    if (!response.ok) {
      const error = await response.json().catch(() => null);
      console.warn('Assistant upstream status:', response.status, error?.error?.code ?? '');
      return { status: 502, body: { error: 'assistant_upstream' } };
    }
    const result = await response.json();
    const content = result.output?.flatMap(item => item.content ?? []);
    const raw = content?.find(part => part.type === 'output_text')?.text;
    if (!raw || result.status !== 'completed') throw new Error('Incomplete model response');
    const {operations} = JSON.parse(raw);
    if (!Array.isArray(operations) || !operations.length || operations.length > 20) {
      throw new Error('Invalid operation count');
    }
    return {status:200, body:{operations:operations.map(data => {
      if (data.kind === 'clarify' && data.question?.trim()) {
        return {kind:'clarify', question:data.question.trim().slice(0, 500)};
      }
      if (!['create','read','update','delete'].includes(data.kind) ||
          (data.kind === 'create' && (!data.section || !data.title?.trim())) ||
          [data.date, data.targetDate].some(date => date !== null && !validDate(date)) ||
          (data.time !== null && !validTime(data.time))) throw new Error('Invalid operation');
      return {
        kind:data.kind, section:data.section,
        title:data.title?.trim().slice(0, 240) || null, date:data.date, time:data.time,
        target:data.target?.trim().slice(0, 240) || null, targetDate:data.targetDate,
        label:labels.includes(data.label) ? data.label : null,
      };
    })}};
  } catch (error) {
    console.warn('Assistant draft request failed:', error.name);
    return { status: 502, body: { error: 'assistant_upstream' } };
  }
}

module.exports = { draftTask, validDate, validTime };
