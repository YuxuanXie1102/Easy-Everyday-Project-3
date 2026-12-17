'use strict';

const DEFAULT_MODEL = 'gpt-6.1-terra';
const schema = {
  type: 'object',
  properties: {
    kind: { type: 'string', enum: ['todo', 'clarify'] },
    title: { type: ['string', 'null'] },
    date: { type: ['string', 'null'] },
    time: { type: ['string', 'null'] },
    label: { type: ['string', 'null'] },
    question: { type: ['string', 'null'] },
  },
  required: ['kind', 'title', 'date', 'time', 'label', 'question'],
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
        max_output_tokens: 450,
        instructions: [
          'Prepare an editable dated to-do draft for Easy Everyday. You cannot execute actions or write records.',
          'If the user asks to create a task (including "remind me to" if it expresses a task), return kind todo.',
          'If their main request needs an unsupported action, browsing, existing records, a notification, modification or deletion of an existing item, or they give no identifiable task, return kind clarify and explain briefly that the assistant currently drafts new to-dos.',
          'When currentDraft exists, apply requested corrections to that draft and preserve prior values unless the user changes them or clearly asks for a separate task.',
          'Keep titles concise and in the language of the input. Answer clarification in ' + language + '.',
          'Resolve relative dates from the supplied local date and time zone; use YYYY-MM-DD. If no date is specified, return null. Use HH:mm for explicit times and null for unspecified times. Never guess a time.',
          'Select an exact existing label from the labels list, or return null if uncertain. Do not invent a label. Set unused fields to null.',
        ].join('\n'),
        input: JSON.stringify({ message, currentDraft: prior, today, timeZone, labels }),
        text: { format: { type: 'json_schema', name: 'easy_everyday_task_draft', strict: true, schema } },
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
    const data = JSON.parse(raw);
    if (data.kind === 'clarify' && typeof data.question === 'string' && data.question.trim()) {
      return { status: 200, body: { kind: 'clarify', question: data.question.trim().slice(0, 500) } };
    }
    if (data.kind !== 'todo' || typeof data.title !== 'string' || !data.title.trim() ||
        (data.date !== null && !validDate(data.date)) || (data.time !== null && !validTime(data.time))) {
      throw new Error('Invalid model response');
    }
    return { status: 200, body: {
      kind: 'todo', title: data.title.trim().slice(0, 240),
      date: data.date, time: data.time,
      label: labels.includes(data.label) ? data.label : null,
    } };
  } catch (error) {
    console.warn('Assistant draft request failed:', error.name);
    return { status: 502, body: { error: 'assistant_upstream' } };
  }
}

module.exports = { draftTask, validDate, validTime };
