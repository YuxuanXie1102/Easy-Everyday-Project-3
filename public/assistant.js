(() => {
  const copy = {
    en: {
      demo:'Try example cards', demoIntro:'Examples · no records are saved', demoCompleted:'Example confirmed. No record was saved.', assistant:'Easy Everyday Assistant', preview:'OpenAI · Dated tasks', open:'Open assistant', close:'Close assistant', you:'You',
      greeting:'How’s your day?\nHow can I help you?', placeholder:'Tell me what to do…', voice:'Voice input', attach:'Upload timetable image', send:'Send',
      examples:['Remind me to submit the assignment Friday at 3 PM.','Where are my headphones?','When did I last change the sheets?','Remind me to take the recycling out Friday.'],
      names:['New to-do','Item location','Last activity','New reminder','Save item location','Log completed activity'],
      fields:['Date','Time','Label','Last recorded location','Updated','Last done','Remind me on','At','Location','Recorded on','Completed on'],
      title:['Submit the assignment','Headphones','Change the sheets','Take the recycling out before leaving for the library'],
      sampleDate:'Fri, Dec 18, 2026', olderDate:'Mon, Dec 14, 2026', location:'Front pocket of your backpack', homework:'Homework', demoTime:'3:00 PM',
      add:['Add to-do','','','Set reminder','Save location','Log activity'], edit:'Edit', review:'Review changes', cancel:'Cancel request',
      missing:'Missing', unset:'Not set', ask:'What time should I remind you? You can type, speak, or edit.',
      need:'A time is required to set this reminder.', saved:'Added to your to-do list.', wait:'Preparing…', error:'Could not reach the assistant. Your message is still here. Try again.', offline:'AI requests are unavailable in this local preview. Your input has been kept.', invalid:'Check the date (YYYY-MM-DD) and time (HH:mm).', attachmentOnly:'Photo and PDF analysis is still a preview. Remove the attachment to send a text request.', canceled:'Request canceled.',
      voiceNote:'Voice control is shown for layout testing. Try typing instead.', attached:'Selected for preview:', clear:'Remove attachment',
      titleHint:'Show or hide full title', taskName:'Name',
    },
    'zh-CN': {
      demo:'查看示例卡片', demoIntro:'示例模式 · 不会保存记录', demoCompleted:'示例已确认，未保存记录。', assistant:'轻轻过一天助手', preview:'OpenAI · 日期待办', open:'打开助手', close:'关闭助手', you:'你',
      greeting:'今天过得怎么样？\n有什么我能帮你的？', placeholder:'输入你想做的事…', voice:'语音输入', attach:'上传课表图片', send:'发送',
      examples:['提醒我周五下午三点交作业。','我的耳机放在哪里？','我上次什么时候换床单？','提醒我周五把回收垃圾拿出去。'],
      names:['新增待办','物品位置','上次活动','新增提醒','保存物品位置','记录已完成事项'],
      fields:['日期','时间','标签','上次记录的位置','更新于','上次完成','提醒日期','提醒时间','位置','记录日期','完成日期'],
      title:['交作业','耳机','换床单','去图书馆之前把回收垃圾拿出去'],
      sampleDate:'2026 年 12 月 18 日（周五）', olderDate:'2026 年 12 月 14 日（周一）', location:'背包前袋', homework:'作业', demoTime:'15:00',
      add:['添加待办','','','设置提醒','保存位置','记录活动'], edit:'编辑', review:'核对修改', cancel:'取消请求',
      missing:'缺少信息', unset:'未设置', ask:'几点提醒你？可以打字、说话，或点编辑补上。',
      need:'设置提醒需要填写时间。', saved:'已添加到待办列表。', wait:'正在处理…', error:'暂时无法连接助手，原输入已保留，请重试。', offline:'当前本地预览无法调用 AI，原输入已保留。', invalid:'请核对日期（YYYY-MM-DD）和时间（HH:mm）。', attachmentOnly:'照片和 PDF 分析还在预览阶段，移除附件后可发送文字。', canceled:'已取消请求。',
      voiceNote:'这里先展示语音入口，可以先用打字试用。', attached:'已选作预览：', clear:'移除附件',
      titleHint:'展开或收起完整标题', taskName:'名称',
    },
    'zh-TW': {
      demo:'查看示例卡片', demoIntro:'示例模式 · 不會儲存記錄', demoCompleted:'示例已確認，未儲存記錄。', assistant:'輕輕過一天助手', preview:'OpenAI · 日期待辦', open:'開啟助手', close:'關閉助手', you:'你',
      greeting:'今天過得怎麼樣？\n有什麼我能幫你的？', placeholder:'輸入你想做的事…', voice:'語音輸入', attach:'上傳課表圖片', send:'傳送',
      examples:['提醒我週五下午三點交作業。','我的耳機放在哪裡？','我上次什麼時候換床單？','提醒我週五把回收垃圾拿出去。'],
      names:['新增待辦','物品位置','上次活動','新增提醒','儲存物品位置','記錄已完成事項'],
      fields:['日期','時間','標籤','上次記錄的位置','更新於','上次完成','提醒日期','提醒時間','位置','記錄日期','完成日期'],
      title:['交作業','耳機','換床單','去圖書館之前把回收垃圾拿出去'],
      sampleDate:'2026 年 12 月 18 日（週五）', olderDate:'2026 年 12 月 14 日（週一）', location:'背包前袋', homework:'作業', demoTime:'15:00',
      add:['新增待辦','','','設定提醒','儲存位置','記錄活動'], edit:'編輯', review:'核對修改', cancel:'取消請求',
      missing:'缺少資訊', unset:'未設定', ask:'幾點提醒你？可以打字、說話，或點編輯補上。',
      need:'設定提醒需要填寫時間。', saved:'已新增至待辦清單。', wait:'正在處理…', error:'暫時無法連線助手，原輸入已保留，請再試一次。', offline:'目前的本機預覽無法呼叫 AI，原輸入已保留。', invalid:'請核對日期（YYYY-MM-DD）和時間（HH:mm）。', attachmentOnly:'照片及 PDF 分析仍在預覽階段，移除附件後即可傳送文字。', canceled:'已取消請求。',
      voiceNote:'這裡先展示語音入口，可以先用打字試用。', attached:'已選作預覽：', clear:'移除附件',
      titleHint:'展開或收合完整標題', taskName:'名稱',
    },
  };
  const paths = {
    sparkle:'<path d="M12 2a10 10 0 0 0 10 10 10 10 0 0 0-10 10A10 10 0 0 0 2 12 10 10 0 0 0 12 2Z"/>',
    close:'<path d="m6 6 12 12M18 6 6 18"/>', add:'<path d="M12 5v14M5 12h14"/>',
    send:'<path d="M12 20V4m-6 6 6-6 6 6"/>', down:'<path d="m6 9 6 6 6-6"/>',
    mic:'<rect x="9" y="3" width="6" height="13" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  };
  const icon = name => `<svg class="ee-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name]}</svg>`;
  const ui = () => copy[document.documentElement.lang] || copy['zh-CN'];
  const node = (tag, className, value) => {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (value != null) el.textContent = value;
    return el;
  };

  const launch = node('button', 'ee-assistant-launch');
  launch.type = 'button';
  launch.dataset.eeAssistantUi = '';
  launch.setAttribute('aria-controls','ee-assistant');
  launch.setAttribute('aria-expanded','false');
  const root = node('div', 'ee-assistant');
  root.id = 'ee-assistant';
  root.dataset.eeAssistantUi = '';
  root.hidden = true;
  root.innerHTML = `
    <div class="ee-assistant-shade"></div>
    <aside class="ee-assistant-panel" aria-labelledby="ee-assistant-heading">
      <div class="ee-assistant-head">
        <span class="ee-assistant-avatar">${icon('sparkle')}</span>
        <div><h2 id="ee-assistant-heading"></h2><small data-copy="preview"></small></div>
        <button class="ee-round ee-close" type="button">${icon('close')}</button>
      </div>
      <div class="ee-assistant-thread" role="log" aria-label="Assistant conversation"></div>
      <form class="ee-composer">
        <div class="ee-compose-note" role="status"></div>
        <div class="ee-voice-preview" hidden></div>
        <div class="ee-composer-row">
          <button class="ee-round ee-voice" type="button">${icon('mic')}</button>
          <div class="ee-composer-field">
            <button class="ee-round ee-attach" type="button">${icon('add')}</button>
            <input class="ee-message-input" type="text" autocomplete="off" maxlength="500">
          </div>
          <button class="ee-round ee-send" type="submit">${icon('send')}</button>
        </div>
        <p class="ee-compose-example"></p>
        <input class="ee-attachment" type="file" accept="image/png,image/jpeg,image/webp" hidden>
      </form>
    </aside>`;
  document.body.append(root);
  const get = selector => root.querySelector(selector);
  const panel = get('.ee-assistant-panel');
  const thread = get('.ee-assistant-thread');
  const composer = get('.ee-composer');
  const input = get('.ee-message-input');
  const attachment = get('.ee-attachment');
  const note = get('.ee-compose-note');
  const mobile = matchMedia('(max-width:780px)');
  const historyKey = 'easy-everyday-assistant-history-v1';
  let messages = [];
  try {
    const stored = JSON.parse(localStorage.getItem(historyKey) || '[]');
    if (Array.isArray(stored)) messages = stored.filter(entry => Number.isFinite(entry?.sentAt));
  } catch {}
  const contextKey = 'easy-everyday-assistant-context-v1';
  let activeContext = null;
  try { activeContext = JSON.parse(localStorage.getItem(contextKey) || 'null'); } catch {}
  let pending = messages.findLast(entry => (entry.live || entry.action === 'create') && !entry.status) ?? null;
  function saveHistory() {
    if (activeContext && messages.some(entry => entry.contextId === activeContext.id &&
      (['saved','canceled'].includes(entry.status) || (entry.operations && entry.index >= entry.operations.length)))) activeContext = null;
    try {
      localStorage.setItem(historyKey, JSON.stringify(messages));
      if (activeContext) localStorage.setItem(contextKey,JSON.stringify(activeContext));
      else localStorage.removeItem(contextKey);
    }
    catch {}
  }
  let selectedFile = null;
  let recognition = null;
  let sending = false;
  let currentRequest = null;
  const uploadRetries = new WeakMap();
  let exampleMode = false;

  function updateViewport() {
    const viewport = window.visualViewport;
    const height = viewport?.height ?? window.innerHeight;
    const top = viewport?.offsetTop ?? 0;
    const keyboard = mobile.matches && window.innerHeight - height > 100;
    root.style.setProperty('--ee-height', `${height}px`);
    root.style.setProperty('--ee-top', `${top}px`);
    root.style.setProperty('--ee-composer-top', `${top + height}px`);
    root.classList.toggle('is-keyboard', keyboard);
    if (keyboard) root.append(composer);
    else if (composer.parentNode !== panel) panel.append(composer);
    if (keyboard) thread.scrollTop = thread.scrollHeight;
  }
  window.visualViewport?.addEventListener('resize', updateViewport);
  window.visualViewport?.addEventListener('scroll', updateViewport);
  mobile.addEventListener('change', () => { placeLaunch(); updateViewport(); });

  function placeLaunch() {
    if (mobile.matches) document.querySelector('#dark').before(launch);
    else document.body.append(launch);
  }
  function button(label, action, variant = '') {
    const el = node('button', `ee-button ${variant}`, label);
    el.type = 'button';
    el.onclick = action;
    return el;
  }
  function message(role) {
    const c = ui();
    const isUser = role === 'user';
    const container = node('div', `ee-message ee-message-${role}`);
    const profileName = document.querySelector('#profileName')?.value.trim();
    const avatar = node('span', 'ee-assistant-avatar', isUser ? (profileName?.[0] || c.you[0]) : '✦');
    avatar.setAttribute('aria-hidden','true');
    const profileImage = document.querySelector('#profileAvatar')?.getAttribute('src');
    if (isUser && profileImage) {
      const img = node('img');
      img.src = profileImage;
      img.alt = '';
      avatar.replaceChildren(img);
    }
    const body = node('div', 'ee-message-body');
    body.append(node('span', 'ee-message-name', isUser ? (profileName || c.you) : c.assistant));
    container.append(avatar, body);
    thread.append(container);
    return body;
  }
  function setTitle(card, title) {
    const wrap = node('details', 'ee-title');
    const summary = node('summary');
    summary.title = ui().titleHint;
    const value = node('span', 'ee-title-text', title);
    const chevron = node('span', 'ee-title-chevron');
    chevron.innerHTML = icon('down');
    summary.append(value, chevron);
    wrap.append(summary);
    card.append(wrap);
    requestAnimationFrame(() => {
      if (value.scrollWidth <= value.clientWidth) {
        value.style.whiteSpace = 'normal';
        wrap.replaceWith(value);
      }
    });
  }
  function fieldsFor(draft) {
    const c = ui();
    const date = draft.live ? draft.date : (draft.date ?? c.sampleDate);
    const older = draft.date ?? c.olderDate;
    switch (draft.kind) {
      case 0: return [[0,date,'date'],[1,draft.time,'time'],[2,draft.live ? draft.label : (draft.label ?? c.homework),'label']];
      case 1: return [[3,draft.location ?? c.location,'location'],[4,older,'date']];
      case 2: return [[5,older,'date']];
      case 3: return [[6,date,'date'],[7,draft.time,'time']];
      case 4: return [[8,draft.location ?? c.location,'location'],[9,date,'date']];
      case 5: return [[10,date,'date']];
    }
  }
  function renderCard(body, draft) {
    if (draft.status === 'saved' && draft.kind !== 1 && draft.kind !== 2) {
      appendSavedStatus(body, 'create');
      return;
    }
    const c = ui();
    const result = draft.kind === 1 || draft.kind === 2;
    const missing = draft.kind === 3 && !draft.time;
    const title = draft.title ?? c.title[draft.kind === 4 ? 1 : draft.kind === 5 ? 2 : draft.kind];
    const card = node('section', `ee-card${result ? ' ee-card-result' : ''}`);
    card.append(node('p','ee-card-kind',c.names[draft.kind]));
    setTitle(card, title);
    const fields = fieldsFor(draft);
    if (draft.editing) {
      const editor = node('div', 'ee-card-editor');
      const inputs = new Map();
      for (const [label,value,key] of [[c.taskName,title,'title'], ...fields.map(([i,v,k]) => [c.fields[i],v,k])]) {
        const wrap = node('label','',label);
        const field = node('input');
        field.value = value ?? '';
        if (key === 'date' || key === 'time') field.type = key;
        field.maxLength = 240;
        wrap.append(field);
        editor.append(wrap);
        inputs.set(key, field);
      }
      editor.append(button(c.review, () => {
        const values = Object.fromEntries([...inputs].map(([key,field]) => [key,field.value.trim()]));
        if (!values.title) { inputs.get('title').focus(); return; }
        values.date ||= window.easyEverydayAssistant.selectedDay();
        values.label ||= window.easyEverydayAssistant.selectedLabel();
        if (values.date) {
          const date = new Date(values.date + 'T00:00:00Z');
          if (!/^\d{4}-\d{2}-\d{2}$/.test(values.date) || !Number.isFinite(date.getTime()) || date.toISOString().slice(0,10) !== values.date) {
            note.textContent = c.invalid; inputs.get('date').focus(); return;
          }
        }
        if (values.time && !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(values.time)) {
          note.textContent = c.invalid; inputs.get('time').focus(); return;
        }
        Object.assign(draft,values); note.textContent = '';
        draft.editing = false;
        render();
      }, 'ee-button-primary'));
      card.append(editor);
    } else {
      const list = node('dl');
      for (const [index,value,key] of fields) {
        const group = node('div');
        const required = missing && key === 'time';
        const val = node('dd', required ? 'ee-required' : (!value ? 'ee-optional' : ''));
        let display = value;
        if (draft.live && key === 'date' && value) {
          display = new Intl.DateTimeFormat(document.documentElement.lang, {
            dateStyle:'full',timeZone:'UTC'
          }).format(new Date(value + 'T00:00:00Z'));
        }
        if (draft.live && key === 'label' && value) {
          const names = { 作业:['Homework','作業'], 商务:['Business','商務'], 日常:['Daily','日常'], 预约:['Appointment','預約'], 其他:['Other','其他'] };
          display = document.documentElement.lang === 'zh-CN' ? value : (names[value]?.[document.documentElement.lang === 'en' ? 0 : 1] || value);
        }
        const valueLabel = node('span', key === 'label' && display ? 'ee-tag' : '', required ? `! ${c.missing}` : (display || c.unset));
        val.append(valueLabel);
        if (required) valueLabel.title = c.need;
        group.append(node('dt','',c.fields[index]),val);
        list.append(group);
      }
      card.append(list);
      if (missing && !draft.status) {
        card.append(node('p','ee-card-hint',c.ask),node('p','ee-card-hint',c.need));
      }
      if (!result && !draft.status) {
        const actions = node('div','ee-card-actions');
        const confirm = button(c.add[draft.kind], () => finish(draft,'saved'), 'ee-button-primary');
        confirm.disabled = missing;
        actions.append(button(c.edit, () => { draft.editing = true; render(); thread.querySelector('.ee-card-editor input')?.focus(); }),confirm);
        card.append(actions);
      }
    }
    body.append(card);
    if (draft.status) body.append(node('p','ee-card-hint',c[draft.status]));
    if (!result && !draft.status) body.append(button(c.cancel, () => finish(draft,'canceled'),'ee-cancel'));
  }
  function finish(draft, status) {
    if (draft.status || (sending && status === 'saved')) return;
    if (status === 'saved' && draft.live && !window.easyEverydayAssistant?.addConfirmedTask(draft)) {
      note.textContent = ui().invalid;
      return;
    }
    draft.status = status === 'saved' && !draft.live ? 'demoCompleted' : status;
    draft.editing = false;
    if (pending === draft) pending = null;
    saveHistory();
    render();
  }
  function operationCopy() {
    const lang = document.documentElement.lang;
    if (lang === 'en') return {
      sections:{todo:'Dated tasks',note:'Today’s sticky note',shopping:'Shopping list',carry:'What to bring today',confirmation:'Confirmation list',expense:'Expenses',asset:'Assets',location:'Item locations',lastTime:'Last activity'},
      actions:{create:'Add',update:'Update',delete:'Delete',read:'Results'}, choose:'Which record do you mean?',
      empty:'I couldn’t find a matching record.', changed:'Saved.', stale:'This record changed or this action is unavailable. Please check the list and try again.',
      noChange:'What would you like to change?', more:'More matching records were found. Give me a name or date to narrow the list.',
    };
    if (lang === 'zh-TW') return {
      sections:{todo:'日期待辦',note:'今日便條',shopping:'購物清單',carry:'今天要帶什麼',confirmation:'每日確認清單',expense:'記帳',asset:'資產記錄',location:'東西在哪',lastTime:'上次是什麼時候'},
      actions:{create:'新增',update:'修改',delete:'刪除',read:'查詢'}, choose:'你指的是哪一筆？',
      empty:'找不到符合的記錄。', changed:'已儲存。', stale:'記錄已變更或這項操作無法完成，請查看清單後重試。',
      noChange:'你想修改哪個內容？', more:'還有其他符合的記錄，可以提供名稱或日期來縮小範圍。',
    };
    return {
      sections:{todo:'日期待办',note:'今日便签',shopping:'购物清单',carry:'今天要带什么',confirmation:'每日确认清单',expense:'记账',asset:'资产记录',location:'东西在哪',lastTime:'上次是什么时候'},
      actions:{create:'添加',update:'修改',delete:'删除',read:'查询'}, choose:'你指的是哪一条？',
      empty:'没有找到符合的记录。', changed:'已保存。', stale:'记录已变化或这项操作无法完成，请查看清单后再试。',
      noChange:'你想修改什么内容？', more:'还有其他符合的记录，可以提供名称或日期来缩小范围。',
    };
  }

  function recordLabel(record, copy) {
    return [copy.sections[record.section], record.title, record.place, record.amount == null ? null : formatAmount(record.amount), record.date, record.time].filter(Boolean).join(' · ');
  }

  function formatAmount(amount) {
    return new Intl.NumberFormat(document.documentElement.lang || 'zh-CN', {minimumFractionDigits:2,maximumFractionDigits:2}).format(amount);
  }

  function resolveOperation(result, matchedRecords = []) {
    const copy = operationCopy();
    const sentAt = Date.now();
    const entry = {...result, action:result.kind, sentAt};
    if (entry.section === 'label' || (entry.section === 'language' && entry.action === 'update')) return entry;
    if (entry.action === 'create') {
      if (!['asset','location','lastTime'].includes(entry.section) || !entry.title) return entry;
      const existing = window.easyEverydayAssistant.records(entry.section,null)
        .filter(record => record.title.normalize('NFKC').toLowerCase() === entry.title.normalize('NFKC').toLowerCase());
      if (!existing.length) return entry;
      entry.action = 'update';
      if (existing.length === 1) entry.target = existing[0];
      else entry.choices = existing;
      return entry;
    }
    if (entry.action === 'update' && !entry.title && !entry.date && !entry.time && !entry.label && entry.amount == null && !entry.place && !entry.intervalDays && entry.recurring == null) {
      return {reply:copy.noChange, sentAt};
    }
    const query = entry.target?.normalize('NFKC').toLowerCase();
    const eligible = window.easyEverydayAssistant.records(entry.section, entry.targetDate);
    const exact = eligible
      .filter(record => !query || [record.title,record.displayTitle,record.description,record.label].some(value => value?.normalize('NFKC').toLowerCase().includes(query)));
    const candidates = [...matchedRecords.filter(record =>
      (!entry.section || record.section === entry.section ||
        (entry.action === 'read' && ['location','carry'].includes(record.section) && ['location','carry'].includes(entry.section))) &&
      (!entry.targetDate || record.date === entry.targetDate || (record.section === 'confirmation' && eligible.some(item=>item.id===record.id))))];
    for (const record of exact) {
      if (!candidates.some(match => match.section === record.section && match.id === record.id && match.date === record.date)) candidates.push(record);
    }
    if (!candidates.length && entry.action !== 'read') return {...entry, status:'empty'};
    if (entry.action === 'read') {
      const lines = candidates.slice(0, 20).map(record =>
        record.section === 'location' || (record.section === 'carry' && record.place)
          ? {item:record.title, location:record.place}
          : {summary:recordLabel({...record,date:null,time:null},copy).replace(' · ', ': '), date:record.date, time:record.time});
      const hasMore = candidates.length > 20;
      return {...entry, results:lines.length ? lines : [copy.empty], hasMore};
    }
    if (candidates.length > 20) return {reply:copy.more, sentAt};
    if (candidates.length === 1) {
      entry.target = candidates[0];
      entry.section = entry.target.section;
    } else {
      entry.choices = candidates;
    }
    return entry;
  }

  function appendSavedStatus(body, action) {
    const lang = document.documentElement.lang;
    const saved = lang === 'en' ? 'Saved' : lang === 'zh-TW' ? '已儲存' : '已保存';
    const bubble = node('p','ee-bubble ee-saved-status ee-saved-' + action,saved);
    const check = node('span','ee-saved-check');
    check.setAttribute('aria-hidden','true');
    bubble.append(check);
    body.append(bubble);
  }

  function appendOperationHeader(card, entry, copy, progress) {
    const header = node('div','ee-operation-header');
    const label = entry.action === 'read' && document.documentElement.lang === 'en' ? 'Read' : copy.actions[entry.action];
    header.append(node('span','ee-operation-title',label));
    if (progress) header.append(node('span','ee-operation-progress',progress));
    card.append(header);
  }

  function renderLabelOperation(body, entry, onAdvance, progress) {
    const copy = operationCopy();
    const lang = document.documentElement.lang;
    const words = ({
      en:{scope:'Which labels do you want to manage?',todo:'Dated tasks',expense:'Expenses',name:'Label name',old:'Existing label',rename:'New name',review:'Review',yes:'Yes',no:'No',color:'Color',empty:'No records use this label.',warn:'Deleting this label will also permanently delete the following records.',updated:'The label or its records changed. Review the updated list before confirming.',confirm:verb=>verb+' this label?',none:'Choose a label',duplicate:'That label already exists.',notFound:'That label was not found. Choose it below.',limit:'This list has reached its label limit.'},
      'zh-CN':{scope:'你想管理哪个分区的标签？',todo:'日期待办',expense:'记账',name:'标签名称',old:'现有标签',rename:'新名称',review:'预览',yes:'是的',no:'不是',color:'颜色',empty:'这个标签下没有记录。',warn:'删除标签会同时永久删除以下记录。',updated:'标签或记录有变化，请重新确认下面的列表。',confirm:verb=>'确认'+verb+'这个标签吗？',none:'选择标签',duplicate:'这个标签已存在。',notFound:'没有找到这个标签，请从下方选择。',limit:'这个分区的标签数量已达上限。'},
      'zh-TW':{scope:'你想管理哪個分區的標籤？',todo:'日期待辦',expense:'記帳',name:'標籤名稱',old:'現有標籤',rename:'新名稱',review:'預覽',yes:'是的',no:'不是',color:'顏色',empty:'這個標籤下沒有記錄。',warn:'刪除標籤會同時永久刪除以下記錄。',updated:'標籤或記錄有變化，請重新確認下方清單。',confirm:verb=>'確認'+verb+'這個標籤嗎？',none:'選擇標籤',duplicate:'這個標籤已存在。',notFound:'找不到這個標籤，請從下方選擇。',limit:'這個分區的標籤數量已達上限。'},
    })[lang] || {scope:'你想管理哪个分区的标签？',todo:'日期待办',expense:'记账'};
    const card = node('div','ee-card ee-operation ee-operation-' + entry.action);
    const advance = status => {
      entry.status = status;
      if (onAdvance) onAdvance();
      else { saveHistory(); render(); }
    };
    body.append(card);
    appendOperationHeader(card, entry, copy, progress);
    if (entry.status) {
      card.append(node('p','ee-bubble',entry.status === 'saved' ? copy.changed : ui().canceled));
      return;
    }
    if (!entry.labelScope) {
      card.append(node('p','ee-bubble',words.scope));
      const choices = node('div','ee-card-actions');
      for (const scope of ['todo','expense']) choices.append(button(words[scope],()=>{
        entry.labelScope = scope;
        saveHistory(); render();
      }));
      card.append(choices);
    } else {
      const plan = window.easyEverydayAssistant.labelPlan(entry);
      card.append(node('p','',words[entry.labelScope]));
      if (entry.action === 'read') {
        const list = node('ul','ee-operation-results');
        for (const tag of plan.labels || []) list.append(node('li','',tag.name));
        card.append(list);
        if (onAdvance) card.append(button(words.review,()=>advance('saved')));
        return;
      }
      const preview = node('div','ee-card-editor');
      if (entry.labelChanged) preview.append(node('p','ee-card-hint',words.updated));
      if (plan.error || entry.labelEditing) {
        if (words[plan.error]) preview.append(node('p','ee-card-hint',words[plan.error]));
        let target, name;
        if (entry.action !== 'create') {
          const field = node('label','',words.old);
          target = node('select');
          const empty = node('option','',words.none);
          empty.value = '';
          target.append(empty);
          for (const label of (plan.labels || window.easyEverydayAssistant.labelPlan({...entry,action:'read'}).labels)) {
            const option = node('option','',label.name);
            option.value = label.name;
            target.append(option);
          }
          target.value = plan.oldName || entry.target || '';
          field.append(target);
          preview.append(field);
        }
        if (entry.action !== 'delete') {
          const field = node('label','',entry.action === 'update' ? words.rename : words.name);
          name = node('input');
          name.maxLength = 64;
          name.value = entry.title || '';
          field.append(name);
          preview.append(field);
        }
        preview.append(button(words.review,()=>{
          if (target) entry.target = target.value;
          if (name) entry.title = name.value.trim();
          entry.labelEditing = false;
          saveHistory(); render();
        }));
      } else {
        const deleteTitle = lang === 'en' ? 'Delete ' + plan.oldName + '?'
          : (lang === 'zh-TW' ? '刪除「' : '删除「') + plan.oldName + '」？';
        if (entry.action === 'delete') preview.append(node('h3','ee-record-title',deleteTitle));
        else preview.append(node('p','ee-bubble',words.confirm(copy.actions[entry.action])));
        const line = node('p','ee-label-preview');
        const swatch = node('i','ee-label-swatch');
        swatch.style.backgroundColor = plan.color;
        line.append(swatch,document.createTextNode(entry.action==='update' ? plan.oldName+' → '+plan.newName : plan.oldName || plan.newName));
        if (entry.action !== 'delete') preview.append(line);
        if (entry.action === 'delete') {
          preview.append(node('p','ee-card-hint',plan.affected.length ? words.warn : words.empty));
          if (plan.affected.length) {
            const list = node('ol','ee-operation-results ee-label-affected');
            for (const record of plan.affected) list.append(node('li','',[
              record.title,record.date,record.amount==null ? null : formatAmount(record.amount),
            ].filter(Boolean).join(' · ')));
            preview.append(list);
          }
        }
        const actions = node('div','ee-card-actions');
        if (entry.action !== 'delete') actions.append(button(ui().edit,()=>{entry.labelEditing=true;render()}));
        actions.append(button(entry.action === 'delete' ? (lang === 'en' ? 'Delete label' : lang === 'zh-TW' ? '刪除標籤' : '删除标签') : words.yes,()=>{
            if (entry.status) return;
            if (window.easyEverydayAssistant.applyLabel(entry,plan)) advance('saved');
            else { entry.labelChanged=true;saveHistory();render(); }
          },'ee-button ee-button-primary'));
        preview.append(actions);
      }
      card.append(preview);
    }
    body.append(button(ui().cancel,()=>advance('canceled'),'ee-cancel'));
  }

  function renderOperation(body, entry, onAdvance = null, progress = null) {
    if (entry.status === 'saved' && entry.action !== 'read') {
      appendSavedStatus(body, entry.action);
      return;
    }
    if (entry.section === 'label') { renderLabelOperation(body,entry,onAdvance,progress); return; }
    const outside = body;
    const copy = operationCopy();
    const card = node('div', 'ee-card ee-operation ee-operation-' + entry.action);
    body.append(card);
    body = card;
    appendOperationHeader(body, entry, copy, progress);
    if (entry.section === 'language') {
      const lang = document.documentElement.lang;
      const names = lang === 'en' ? {'zh-CN':'Simplified Chinese','zh-TW':'Traditional Chinese',en:'English'}
        : lang === 'zh-TW' ? {'zh-CN':'簡體中文','zh-TW':'繁體中文',en:'英文'}
        : {'zh-CN':'简体中文','zh-TW':'繁体中文',en:'英文'};
      const name = names[entry.interfaceLanguage];
      if (entry.status || !name) {
        body.append(node('p','ee-bubble',entry.status === 'saved' ? copy.changed : entry.status === 'canceled' ? ui().canceled : copy.stale));
        if (onAdvance) body.append(button(lang === 'en' ? 'Next' : lang === 'zh-TW' ? '下一項' : '下一项',onAdvance));
        return;
      }
      const question = lang === 'en' ? 'Switch the interface to ' + name + '?'
        : (lang === 'zh-TW' ? '要將介面切換成' : '要将界面切换成') + name + '？';
      body.append(node('p','ee-bubble',question));
      const actions = node('div','ee-card-actions');
      const finish = accepted => {
        if (entry.status) return;
        if (accepted && !window.easyEverydayAssistant.setLanguage(entry.interfaceLanguage)) return;
        entry.status = accepted ? 'saved' : 'canceled';
        if (onAdvance) onAdvance();
        else { saveHistory(); render(); }
      };
      actions.append(button(lang === 'en' ? 'No' : '不是',()=>finish(false)),
        button(lang === 'en' ? 'Yes' : '是的',()=>finish(true),'ee-button ee-button-primary'));
      body.append(actions);
      return;
    }
    if (entry.action === 'read') {
      const lang = document.documentElement.lang;
      const labels = lang === 'en' ? ['Item','Location'] : ['物品','位置'];
      const results = (entry.results || []).map(line => {
        if (typeof line !== 'string') return line;
        // Older chat entries stored locations as a single formatted string.
        const fields = line.split(' · ');
        if (fields.length === 3 && ['Item locations','东西在哪','東西在哪'].includes(fields[0])) {
          return {item:fields[1],location:fields[2]};
        }
        const dateIndex = fields.findIndex((field,index) => index >= 2 && /^\d{4}-\d{2}-\d{2}$/.test(field));
        if (dateIndex >= 0) return {summary:fields.slice(0,dateIndex).join(' · ').replace(' · ', ': '), date:fields[dateIndex],time:fields.slice(dateIndex + 1).join(' · ')};
        return line;
      });
      const grouped = results.some(result => result && typeof result === 'object' && 'item' in result);
      const list = node(grouped ? 'ol' : 'ul','ee-operation-results' + (grouped ? ' ee-location-results' : ''));
      for (const result of results) {
        if (!result || typeof result !== 'object') {
          list.append(node('li','',result));
          continue;
        }
        const item = node('li');
        if ('summary' in result) {
          item.append(node('div','ee-read-summary',result.summary));
          const timestamp = [result.date,result.time].filter(Boolean).join(' ');
          if (timestamp) item.append(node('div','ee-read-time',(lang === 'en' ? 'Time: ' : lang === 'zh-TW' ? '時間：' : '时间：') + timestamp));
          list.append(item);
          continue;
        }
        item.append(node('strong','ee-location-result-line',result.item || '—'));
        item.append(node('div','ee-location-result-line ee-location-value',labels[1] + (lang === 'en' ? ': ' : '：') + (result.location || '—')));
        list.append(item);
      }
      if (grouped) {
        body.append(node('h3','ee-record-title',copy.sections.location));
        const count = lang === 'en' ? results.length + (results.length === 1 ? ' matching item' : ' matching items')
          : (lang === 'zh-TW' ? '符合的物品：' : '符合的物品：') + results.length;
        body.append(node('p','ee-result-count',count));
      }
      body.append(list);
      if (entry.hasMore) body.append(node('p','ee-card-hint',copy.more));
      if (onAdvance) {
        const next = {en:'Next','zh-TW':'下一項','zh-CN':'下一项'}[document.documentElement.lang] || '下一项';
        body.append(button(next,onAdvance));
      }
      return;
    }
    if (entry.status) {
      body.append(node('p','ee-bubble',entry.status === 'saved' ? copy.changed : entry.status === 'canceled' ? ui().canceled : entry.status === 'empty' ? copy.empty : copy.stale));
      if (onAdvance) outside.append(button(ui().cancel,onAdvance,'ee-cancel'));
      return;
    }
    if (entry.choices) {
      body.append(node('p','ee-bubble',copy.choose));
      for (const record of entry.choices) {
        body.append(button(recordLabel(record, copy), () => {
          entry.target = record;
          entry.section = record.section;
          delete entry.choices;
          saveHistory();
          render();
        }));
      }
    } else {
      const lang = document.documentElement.lang;
      const words = lang === 'en'
        ? {simple:'Simple', important:'Important', priority:'Choose a confirmation level', date:'Date', time:'Time', name:'Name'}
        : lang === 'zh-TW'
          ? {simple:'簡單', important:'重要', priority:'選擇確認等級', date:'日期', time:'時間', name:'名稱'}
          : {simple:'简单', important:'重要', priority:'选择确认等级', date:'日期', time:'时间', name:'名称'};
      const needsLevel = entry.section === 'confirmation' && entry.action === 'create';
      const controls = node('div','ee-card-editor');
      const fieldWords = lang === 'en'
        ? {type:'Type', event:'Event name', validity:'Validity', once:'Today only', daily:'Every day', amount:'Amount', place:'Location', repeat:'Repeat', days:n => 'Remind in ' + n + ' days'}
        : lang === 'zh-TW'
          ? {type:'類型', event:'事件名稱', validity:'有效期', once:'僅今天', daily:'每天', amount:'金額', place:'位置', repeat:'重複', days:n => n + ' 天後提醒'}
          : {type:'类型', event:'事件名称', validity:'有效期', once:'仅今天', daily:'每天', amount:'金额', place:'位置', repeat:'重复', days:n => n + ' 天后提醒'};
      let titleInput, dateInput, timeInput, amountInput, placeInput;
      const needsName = entry.section === 'asset' && entry.action === 'create' && !entry.title;
      const addField = (label, type, value) => {
          const field = node('label','',label);
          const input = node('input');
          input.type = type;
          input.value = value ?? '';
          if (type === 'text') input.maxLength = 240;
          field.append(input);
          controls.append(field);
          return input;
        };
      const needsPlace = entry.section === 'location' && entry.action === 'create' && !entry.place;
      const needsAmount = ['asset','expense'].includes(entry.section) && entry.action === 'create' && entry.amount == null;
      if (entry.editing || needsName || needsPlace || needsAmount) {
        titleInput = addField(entry.section === 'carry' ? fieldWords.event : words.name, 'text', entry.title || entry.target?.title);
        if (['todo','carry','confirmation','expense','asset','lastTime'].includes(entry.section)) {
          dateInput = addField(words.date, 'date', entry.date || entry.target?.date);
        }
        if (['expense','asset'].includes(entry.section)) { amountInput = addField(fieldWords.amount,'number',entry.amount ?? entry.target?.amount); amountInput.step = '0.01'; amountInput.min = '0'; }
        if (['location','carry'].includes(entry.section)) placeInput = addField(fieldWords.place,'text',entry.place || entry.target?.place);
        if (entry.section === 'todo') timeInput = addField(words.time, 'time', entry.time || entry.target?.time);
      }
      const table = node('dl','ee-operation-fields');
      const row = (label,value) => {
        if (value == null || value === '') return;
        table.append(node('dt','',label));
        const dd = node('dd');
        dd.append(value);
        table.append(dd);
      };
      const recordTitle = entry.title || entry.target?.displayTitle || entry.target?.title;
      const change = (oldValue,newValue,stacked = false) => {
        if (entry.action !== 'update' || oldValue == null || newValue == null || oldValue === newValue) return newValue ?? oldValue;
        const pair = node('span','ee-operation-change' + (stacked ? ' ee-date-change' : ''));
        pair.append(node('del','',oldValue),node('span','',' → '),node('strong','',newValue));
        return pair;
      };
      if (recordTitle) body.append(node('h3','ee-record-title',recordTitle));
      row(lang === 'en' ? 'List' : lang === 'zh-TW' ? '清單' : '清单',copy.sections[entry.section]);
      if (entry.action === 'update' && entry.title && entry.target?.title && entry.title !== entry.target.title) {
        row(fieldWords.event,change(entry.target.displayTitle || entry.target.title,entry.title));
      }
      row(words.date,change(entry.target?.date,entry.date,true));
      row(words.time,change(entry.target?.time,entry.time));
      row(fieldWords.place,change(entry.target?.place,entry.place));
      const oldAmount = entry.target?.amount;
      const amount = change(oldAmount == null ? null : formatAmount(oldAmount),entry.amount == null ? null : formatAmount(entry.amount));
      if (entry.section === 'expense' && amount?.nodeType === 1) {
        const amountPreview = node('div','ee-expense-change');
        amountPreview.append(amount);
        body.append(amountPreview);
      } else row(fieldWords.amount,amount);
      if (entry.intervalDays) row(fieldWords.repeat,fieldWords.days(entry.intervalDays));
      body.append(table);
      body.append(controls);
      const actions = node('div','ee-card-actions');
      const confirmLabel = lang === 'en' && entry.action === 'update' ? 'Save changes'
        : lang === 'en' && entry.action === 'create' && entry.section === 'carry' ? 'Add item'
        : copy.actions[entry.action];
      const confirm = button(confirmLabel, () => {
        if (entry.status) return;
        if (titleInput) {
          if (!titleInput.value.trim()) { titleInput.focus(); return; }
          entry.title = titleInput.value.trim();
          if (dateInput?.value) entry.date = dateInput.value;
          if (timeInput?.value) entry.time = timeInput.value;
        }
        if (amountInput) { if ((needsAmount && !amountInput.value) || !amountInput.reportValidity()) { amountInput.focus(); return; } if (amountInput.value) entry.amount = Number(amountInput.value); }
        if (placeInput) { entry.place = placeInput.value.trim(); if (needsPlace && !entry.place) { placeInput.focus(); return; } }
        if (entry.section === 'carry' && entry.action !== 'delete') entry.recurring = Boolean(entry.recurring ?? entry.target?.recurring);
        entry.status = window.easyEverydayAssistant.apply(entry) ? 'saved' : 'stale';
        if (pending === entry) pending = null;
        if (entry.status === 'saved' && onAdvance) onAdvance();
        else { saveHistory(); render(); }
      },'ee-button ee-button-primary');
      if (needsLevel || (entry.section === 'confirmation' && entry.editing && entry.action === 'update')) {
        const levels = node('fieldset','ee-confirmation-level');
        levels.append(node('legend','',words.priority));
        for (const [value, label] of [[false,words.simple],[true,words.important]]) {
          const option = node('label');
          const radio = node('input');
          radio.type = 'radio';
          radio.name = 'ee-confirmation-' + entry.sentAt + '-' + thread.children.length;
          radio.checked = (entry.important ?? entry.target?.important) === value;
          radio.onchange = () => {
            entry.important = value;
            confirm.disabled = false;
            saveHistory();
          };
          option.append(radio, document.createTextNode(label));
          levels.append(option);
        }
        confirm.disabled = needsLevel && typeof entry.important !== 'boolean';
        body.append(levels);
      }
      if (entry.section === 'carry' && ['create','update'].includes(entry.action)) {
        const validity = node('fieldset','ee-confirmation-level');
        validity.setAttribute('aria-label',fieldWords.validity);
        for (const [value,label] of [[false,fieldWords.once],[true,fieldWords.daily]]) {
          const option = node('label');
          const radio = node('input');
          radio.type = 'radio';
          radio.name = 'ee-validity-' + entry.sentAt + '-' + thread.children.length;
          radio.checked = Boolean(entry.recurring ?? entry.target?.recurring) === value;
          radio.onchange = () => { entry.recurring = value; saveHistory(); };
          option.append(radio,document.createTextNode(label));
          validity.append(option);
        }
        const value = node('dd');
        value.append(validity);
        const locationRow = Array.from(table.children).find(field => field.tagName === 'DT' && field.textContent === fieldWords.place);
        table.insertBefore(node('dt','',fieldWords.validity),locationRow || null);
        table.insertBefore(value,locationRow || null);
      }
      if (!entry.editing && !needsName && !needsPlace && !needsAmount && entry.action !== 'delete') {
        actions.append(button(ui().edit, () => { entry.editing = true; render(); }));
      }
      actions.append(confirm);
      body.append(actions);
    }
    outside.append(button(ui().cancel, () => {
      entry.status = 'canceled';
      if (pending === entry) pending = null;
      if (onAdvance) onAdvance();
      else { saveHistory(); render(); }
    },'ee-cancel'));
  }

  function renderBatch(body, batch) {
    const total = batch.operations.length;
    const lang = document.documentElement.lang;
    if (batch.index >= total) {
      const done = lang === 'en' ? 'Review complete' : lang === 'zh-TW' ? '已逐項處理' : '已逐项处理';
      body.append(node('p','ee-bubble',done + ' · ' + total + '/' + total));
      return;
    }
    const card = node('div','ee-card ee-batch-card');
    body.append(card);
    body = card;
    const progress = (batch.index + 1) + ' / ' + total;
    const operation = batch.operations[batch.index];
    batch.current ??= operation.kind === 'clarify' ? {reply:operation.question} : resolveOperation(operation,operation.matchedRecords);
    const advance = () => {
      if (batch.current?.status === 'saved') batch.lastSaved = batch.current;
      batch.index += 1;
      batch.current = null;
      saveHistory();
      render();
      thread.scrollTop = thread.scrollHeight;
    };
    if (batch.current.reply != null || batch.current.status === 'stale') {
      body.append(node('p','ee-operation-progress',progress));
      body.append(node('p','ee-bubble',batch.current.reply ?? operationCopy().stale));
      body.append(button(lang === 'en' ? 'Next' : lang === 'zh-TW' ? '下一項' : '下一项',advance));
    } else {
      renderOperation(body,batch.current,advance,progress);
    }
  }

  function render() {
    const c = ui();
    const scroll = thread.scrollTop;
    thread.replaceChildren();
    const intro = message('assistant');
    intro.append(node('p','ee-bubble',c.greeting));
    const dateFormat = new Intl.DateTimeFormat(document.documentElement.lang || 'zh-CN', {dateStyle:'long'});
    let previousDate;
    for (const entry of messages) {
      const date = dateFormat.format(entry.sentAt);
      if (date !== previousDate) {
        const separator = node('time','ee-chat-date',date);
        separator.dateTime = new Date(entry.sentAt).toISOString();
        thread.append(separator);
        previousDate = date;
      }
      if (entry.request != null) {
        message('user').append(node('p','ee-bubble',entry.request));
        if (currentRequest === entry) {
          const status = node('p','ee-preparing',entry.image ? mediaCopy().scan : c.wait);
          status.setAttribute('role','status');
          message('assistant').append(status);
        } else if (entry.delivery) {
          const feedback = message('assistant');
          const copy = chatControlCopy();
          feedback.append(node('p','ee-bubble',entry.image ? mediaCopy().imageError : copy.failed));
          const retry = entry.image ? uploadRetries.get(entry) : () => send(entry.request,entry);
          if (retry) feedback.append(button(copy.retry,retry));
        }
      }
      else if (entry.reply != null) message('assistant').append(node('p','ee-bubble',entry.reply));
      else if (entry.clearChat) renderClearChat(message('assistant'),entry);
      else if (entry.timetable) renderTimetable(message('assistant'),entry);
      else if (entry.operations) renderBatch(message('assistant'), entry);
      else if (entry.action) renderOperation(message('assistant'), entry);
      else renderCard(message('assistant'), entry);
    }
    thread.scrollTop = scroll;
  }

  function mediaCopy() {
    return ({
      en:{transcribing:'Converting speech to text…',noSpeech:'I couldn’t hear any speech. Try recording again.',listening:'Listening… tap the microphone to stop.',reviewVoice:'Review the text, then send.',voiceError:'Voice input is unavailable. Check your microphone permission or type your message.',image:'Timetable image',scan:'Reading the timetable…',imageError:'Could not read this timetable image. Try a clear JPG, PNG or WebP.',empty:'No weekly classes were found in this image.',title:'Import weekly timetable',period:'Semester dates (required)',semesterStart:'Semester starts',semesterEnd:'Semester ends',weekday:'Day',name:'Course name',start:'Class starts',end:'Class ends',room:'Room or location',save:'Save timetable',invalid:'Check both semester dates and each class’s day, name and times. Save or close any open weekly schedule editor first.',saved:'Weekly timetable saved.',remove:'Remove class'},
      'zh-CN':{transcribing:'正在转写语音…',noSpeech:'没有听到清楚的人声，请再录一次。',listening:'正在听，再点一次麦克风停止。',reviewVoice:'确认转写文字后再发送。',voiceError:'语音输入暂不可用，请检查麦克风权限，或直接输入文字。',image:'课表图片',scan:'正在识别课表…',imageError:'无法读取这张课表，请试一张清楚的 JPG、PNG 或 WebP。',empty:'图片里没有识别到每周课程。',title:'导入每周课表',period:'学期起止日期（必填）',semesterStart:'学期开始',semesterEnd:'学期结束',weekday:'星期',name:'课程名称',start:'上课时间',end:'下课时间',room:'教室或地点',save:'保存课表',invalid:'请检查学期起止日期及每节课的星期、名称和时间。如果每周课表编辑器还开着，请先保存或关闭。',saved:'已保存每周课表。',remove:'移除这节课'},
      'zh-TW':{transcribing:'正在轉寫語音…',noSpeech:'沒有聽到清楚的人聲，請再錄一次。',listening:'正在聽，再點一次麥克風停止。',reviewVoice:'確認轉寫文字後再傳送。',voiceError:'語音輸入暫不可用，請檢查麥克風權限，或直接輸入文字。',image:'課表圖片',scan:'正在辨識課表…',imageError:'無法讀取這張課表，請試一張清楚的 JPG、PNG 或 WebP。',empty:'圖片中沒有辨識到每週課程。',title:'匯入每週課表',period:'學期起訖日期（必填）',semesterStart:'學期開始',semesterEnd:'學期結束',weekday:'星期',name:'課程名稱',start:'上課時間',end:'下課時間',room:'教室或地點',save:'儲存課表',invalid:'請檢查學期起訖日期及每堂課的星期、名稱和時間。如果每週課表編輯器還開著，請先儲存或關閉。',saved:'已儲存每週課表。',remove:'移除這堂課'},
    })[document.documentElement.lang] || {voice:'Choose speaking language'};
  }

  function renderTimetable(body, entry) {
    const copy = mediaCopy();
    const table = node('form','ee-card ee-operation ee-operation-create ee-timetable');
    body.append(table);
    table.append(node('strong','ee-operation-title',copy.title));
    if (entry.status) {
      table.append(node('p','',entry.status === 'saved' ? copy.saved : ui().canceled));
      return;
    }
    const timetable = entry.timetable;
    const addField = (parent, item, key, label, type, required = true) => {
      const field = node('label','',label);
      const control = node(type === 'weekday' ? 'select' : 'input');
      if (type === 'weekday') {
        const empty = node('option','','—');
        empty.value = '';
        control.append(empty);
        const formatter = new Intl.DateTimeFormat(document.documentElement.lang || 'zh-CN',{weekday:'long',timeZone:'UTC'});
        for(let day=0;day<7;day++) {
          const option = node('option','',formatter.format(new Date(Date.UTC(2026,0,4+day))));
          option.value = String(day);
          control.append(option);
        }
      } else {
        control.type = type;
        if (type === 'text') control.maxLength = 160;
      }
      control.required = required;
      control.value = item[key] ?? '';
      if (type === 'date' || type === 'time') {
        control.onkeydown = event => { if (event.key === 'Enter') event.preventDefault(); };
      }
      control.oninput = () => {
        item[key] = type === 'weekday' ? (control.value === '' ? null : Number(control.value)) : control.value;
        saveHistory();
      };
      field.append(control);
      parent.append(field);
    };
    const dates = node('fieldset','ee-timetable-period');
    dates.append(node('legend','',copy.period));
    addField(dates,timetable,'semesterStart',copy.semesterStart,'date');
    addField(dates,timetable,'semesterEnd',copy.semesterEnd,'date');
    table.append(dates);
    const classes = node('div','ee-timetable-classes');
    timetable.classes.forEach((row,index) => {
      const group = node('fieldset','ee-timetable-class');
      group.append(node('legend','',String(index+1)));
      addField(group,row,'weekday',copy.weekday,'weekday');
      addField(group,row,'name',copy.name,'text');
      addField(group,row,'start',copy.start,'time');
      addField(group,row,'end',copy.end,'time');
      addField(group,row,'room',copy.room,'text',false);
      if (timetable.classes.length > 1) group.append(button(copy.remove,()=>{
        timetable.classes.splice(index,1);
        saveHistory(); render();
      }));
      classes.append(group);
    });
    table.append(classes);
    const feedback = node('p','ee-compose-note');
    feedback.setAttribute('role','status');
    const actions = node('div','ee-card-actions');
    const confirm = node('button','ee-button ee-button-primary',copy.save);
    confirm.type = 'submit';
    actions.append(confirm);
    table.append(feedback,actions);
    table.onchange = () => { feedback.textContent = ''; };
    table.onsubmit = event => {
      event.preventDefault();
      if (!window.easyEverydayAssistant.importTimetable(timetable)) {
        feedback.textContent = copy.invalid;
        return;
      }
      entry.status = 'saved';
      saveHistory(); render();
    };
    body.append(button(ui().cancel,()=>{
      entry.status = 'canceled';
      saveHistory(); render();
    },'ee-cancel'));
  }

  function beginRequest(entry, previous) {
    if (!previous) messages.push(entry);
    sending = true;
    currentRequest = entry;
    entry.delivery = 'pending';
    get('.ee-send').disabled = true;
    note.textContent = '';
    saveHistory();
    render();
    thread.scrollTop = thread.scrollHeight;
  }

  function finishRequest(entry, succeeded) {
    if (succeeded) delete entry.delivery;
    else entry.delivery = 'failed';
    currentRequest = null;
    sending = false;
    get('.ee-send').disabled = false;
    saveHistory();
    render();
    thread.scrollTop = thread.scrollHeight;
  }

  async function sendTimetable(file, request, previous = null) {
    if (sending || clearDialog.open) return;
    const copy = mediaCopy();
    const entry = previous || {request:copy.image + ': ' + file.name + (request ? '\n' + request : ''),sentAt:Date.now(),image:true};
    selectedFile = null;
    attachment.value = '';
    uploadRetries.set(entry,()=>sendTimetable(file,request,entry));
    beginRequest(entry,previous);
    let succeeded = false;
    try {
      if (!['image/jpeg','image/png','image/webp'].includes(file.type) || file.size > 20 * 1024 * 1024) throw new Error('Unsupported image');
      const bitmap = await createImageBitmap(file);
      const scale = Math.min(1,2200 / Math.max(bitmap.width,bitmap.height));
      const canvas = node('canvas');
      canvas.width = Math.max(1,Math.round(bitmap.width*scale));
      canvas.height = Math.max(1,Math.round(bitmap.height*scale));
      const context = canvas.getContext('2d');
      context.fillStyle = '#fff';
      context.fillRect(0,0,canvas.width,canvas.height);
      context.drawImage(bitmap,0,0,canvas.width,canvas.height);
      bitmap.close();
      const image = canvas.toDataURL('image/jpeg',0.88);
      const response = await fetch('/api/assistant/timetable',{
        method:'POST',headers:{'Content-Type':'application/json'},
        body:JSON.stringify({image,note:request,locale:document.documentElement.lang}),
      });
      if (!response.ok) throw new Error('Timetable request failed');
      const timetable = await response.json();
      const sentAt = Date.now();
      if (timetable.classes?.length) messages.push({timetable,sentAt});
      else messages.push({reply:copy.empty,sentAt});
      uploadRetries.delete(entry);
      succeeded = true;
    } catch {
      // The failed message and a retry action are rendered in the conversation.
    } finally {
      finishRequest(entry,succeeded);
    }
  }

  async function startVoice() {
    const copy = mediaCopy();
    if (sending || recognition) return;
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
      note.textContent = copy.voiceError;
      return;
    }
    const session = {controller:new AbortController(),stream:null,recorder:null,timer:null};
    recognition = session;
    const mic = get('.ee-voice');
    const finish = message => {
      if (recognition !== session) return;
      stopVoice();
      note.textContent = message;
    };
    try {
      session.stream = await navigator.mediaDevices.getUserMedia({audio:true});
      if (recognition !== session) {
        session.stream.getTracks().forEach(track=>track.stop());
        return;
      }
      const mimeType = ['audio/webm;codecs=opus','audio/mp4','audio/ogg;codecs=opus']
        .find(type=>MediaRecorder.isTypeSupported(type));
      session.recorder = new MediaRecorder(session.stream,{...(mimeType ? {mimeType} : {}),audioBitsPerSecond:48000});
      const chunks = [];
      session.recorder.ondataavailable = event => { if (event.data.size) chunks.push(event.data); };
      session.recorder.onerror = () => finish(copy.voiceError);
      session.recorder.onstop = async () => {
        clearTimeout(session.timer);
        session.stream.getTracks().forEach(track=>track.stop());
        if (recognition !== session) return;
        mic.setAttribute('aria-pressed','false');
        session.previewRecognition?.abort();
        note.textContent = copy.transcribing;
        try {
          const type = (chunks[0]?.type || session.recorder.mimeType).split(';')[0];
          const blob = new Blob(chunks,{type});
          if (!blob.size || blob.size > 1750000) throw new Error('Invalid recording');
          const audio = await new Promise((resolve,reject)=>{
            const reader = new FileReader();
            reader.onload = ()=>resolve(reader.result);
            reader.onerror = reject;
            reader.readAsDataURL(blob);
          });
          if (recognition !== session) return;
          const response = await fetch('/api/assistant/transcribe',{
            method:'POST',headers:{'Content-Type':'application/json'},
            body:JSON.stringify({audio}),signal:session.controller.signal,
          });
          if (!response.ok) throw new Error('Transcription request failed');
          const {text} = await response.json();
          if (recognition !== session) return;
          if (!text) { finish(copy.noSpeech); return; }
          input.value = [input.value.trim(),text].filter(Boolean).join(' ').slice(0,input.maxLength);
          finish(copy.reviewVoice);
          input.focus({preventScroll:true});
          input.setSelectionRange(input.value.length,input.value.length);
          input.scrollLeft = input.scrollWidth;
        } catch {
          finish(copy.voiceError);
        }
      };
      session.recorder.start();
      const BrowserSpeech = window.SpeechRecognition || window.webkitSpeechRecognition;
      const preview = get('.ee-voice-preview');
      if (BrowserSpeech) {
        try {
          const live = new BrowserSpeech();
          session.previewRecognition = live;
          live.lang = document.documentElement.lang === 'en' ? 'en-CA' : document.documentElement.lang || 'zh-CN';
          live.continuous = true;
          live.interimResults = true;
          live.onresult = event => {
            if (recognition !== session || session.recorder.state !== 'recording') return;
            preview.textContent = Array.from(event.results).map(result=>result[0]?.transcript || '').join(' ').trim();
            preview.hidden = !preview.textContent;
            preview.scrollTop = preview.scrollHeight;
            thread.scrollTop = thread.scrollHeight;
          };
          live.start();
        } catch { session.previewRecognition = null; }
      }
      session.timer = setTimeout(()=>{ if (session.recorder.state === 'recording') session.recorder.stop(); },60000);
      mic.setAttribute('aria-pressed','true');
      note.textContent = copy.listening;
    } catch {
      finish(copy.voiceError);
    }
  }

  function stopVoice() {
    const session = recognition;
    if (!session) return;
    recognition = null;
    clearTimeout(session.timer);
    session.controller.abort();
    session.previewRecognition?.abort();
    const preview = get('.ee-voice-preview');
    preview.hidden = true;
    preview.textContent = '';
    if (session.recorder?.state === 'recording') session.recorder.stop();
    session.stream?.getTracks().forEach(track=>track.stop());
    get('.ee-voice').setAttribute('aria-pressed','false');
  }

  function chatControlCopy() {
    const lang = document.documentElement.lang;
    if (lang === 'en') return {
      title:'Delete all chats with the AI assistant?', repeat:'Permanently delete all chats with the AI assistant?',
      warning:'This can’t be undone. Deleted chats can’t be recovered.', cancel:'Cancel', confirm:'Continue', remove:'Delete chats',
      canceled:'Request canceled.', error:'Could not clear chat history. Try again.', failed:'The message could not be sent.', retry:'Retry',
    };
    if (lang === 'zh-TW') return {
      title:'要刪除與 AI 助手的所有聊天記錄嗎？', repeat:'確定要刪除與 AI 助手的所有聊天記錄嗎？',
      warning:'此操作無法復原，刪除的聊天記錄無法恢復。', cancel:'取消', confirm:'確定', remove:'刪除聊天記錄',
      canceled:'已取消請求。', error:'無法清除聊天記錄，請重試。', failed:'訊息未能傳送。', retry:'重試',
    };
    return {
      title:'要删除与 AI 助手的所有聊天记录吗？', repeat:'确定要删除与 AI 助手的所有聊天记录吗？',
      warning:'该操作不可撤销，删除的聊天记录无法恢复。', cancel:'取消', confirm:'确定', remove:'删除聊天记录',
      canceled:'已取消请求。', error:'无法清除聊天记录，请重试。', failed:'消息未能发送。', retry:'重试',
    };
  }

  const clearDialog = node('dialog','ee-clear-dialog');
  const clearTitle = node('h3');
  clearTitle.id = 'ee-clear-title';
  clearDialog.setAttribute('aria-labelledby',clearTitle.id);
  const clearWarning = node('p');
  const clearActions = node('div','ee-card-actions');
  const cancelClear = button('',()=>clearDialog.close());
  const confirmClear = button('',()=>{
    if (sending) return;
    try {
      localStorage.removeItem(historyKey);
      localStorage.removeItem(contextKey);
    } catch {
      clearDialog.close();
      note.textContent = chatControlCopy().error;
      return;
    }
    stopVoice();
    messages = [];
    pending = null;
    activeContext = null;
    selectedFile = null;
    attachment.value = '';
    input.value = '';
    note.textContent = '';
    clearDialog.close();
    render();
    thread.scrollTop = 0;
  },'ee-button ee-danger');
  clearActions.append(cancelClear,confirmClear);
  clearDialog.append(clearTitle,clearWarning,clearActions);
  root.append(clearDialog);

  function renderClearChat(body,entry) {
    const copy = chatControlCopy();
    const card = node('div','ee-card ee-operation ee-operation-delete');
    body.append(card);
    card.append(node('p','',entry.status ? copy.canceled : copy.title));
    if (entry.status) return;
    const actions = node('div','ee-card-actions');
    actions.append(button(copy.cancel,()=>{
      entry.status = 'canceled';
      saveHistory(); render();
    }),button(copy.confirm,()=>{
      if (sending || clearDialog.open) return;
      clearTitle.textContent = copy.repeat;
      clearWarning.textContent = copy.warning;
      cancelClear.textContent = copy.cancel;
      confirmClear.textContent = copy.remove;
      clearDialog.showModal();
      cancelClear.focus();
    },'ee-button ee-button-primary'));
    card.append(actions);
  }

  function chatCommand(request) {
    const clean = request.normalize('NFKC').trim().replace(/[。！？.!?]+$/,'').trim();
    if (/^(?:请|請|帮我|幫我|把|请帮我|請幫我|我想|我要)?\s*(?:删除|刪除|清除|清空|清理).{0,28}(?:聊天|对话|對話)(?:的)?(?:记录|記錄|歷史|历史)$/.test(clean) ||
        /^(?:please\s+)?(?:clear|delete|erase)\s+(?:all\s+)?(?:(?:of\s+)?(?:our|my|the)\s+)?(?:chat history|conversation history|chats)$/i.test(clean)) return 'clear';
    if (/^(?:算了[，, ]*)?(?:不做了|不加了|不用了|取消(?:这个|這個|刚才的|剛才的)?)(?:吧|了)?$|^算了$|^(?:cancel(?: this| that| it| this request)?|never mind|nevermind)$/i.test(clean)) return 'cancel';
    return null;
  }

  async function send(request, previous = null) {
    if (sending) return;
    if (recognition) {
      if (recognition.recorder?.state === 'recording') recognition.recorder.stop();
      return;
    }
    if (clearDialog.open) return;
    if (selectedFile && !previous) {
      if (input.value.trim() === request) input.value = '';
      return sendTimetable(selectedFile,request);
    }
    if (!request) return;
    if (input.value.trim() === request) input.value = '';
    const command = chatCommand(request);
    if (command) {
      const sentAt = Date.now();
      const latestBatch = messages.findLast(entry=>entry.operations && entry.index < entry.operations.length);
      messages.push({request,sentAt});
      if (command === 'clear') messages.push({clearChat:true,sentAt});
      else {
        if (pending && !pending.status) pending.status = 'canceled';
        if (latestBatch?.current && !latestBatch.current.status) latestBatch.current.status = 'canceled';
        if (latestBatch) latestBatch.index = latestBatch.operations.length;
        activeContext = null;
        pending = null;
        messages.push({reply:chatControlCopy().canceled,sentAt});
      }
      note.textContent = '';
      saveHistory(); render();
      thread.scrollTop = thread.scrollHeight;
      return;
    }
    const entry = previous || {request,sentAt:Date.now()};
    beginRequest(entry,previous);
    let succeeded = false;
    try {
      const activeBatch = messages.findLast(entry => entry.operations && entry.index < entry.operations.length);
      const batchDraft = activeBatch?.current;
      const prior = (batchDraft?.action === 'create' && !batchDraft.status ? batchDraft : pending);
      const context = activeContext;
      const answers = context ? [...context.turns, ...(context.question ? [{question:context.question,answer:request}] : [])].slice(-8) : null;
      const savedCarry = messages.map(entry => entry.lastSaved || entry)
        .findLast(entry => entry.section === 'carry' && entry.status === 'saved' && entry.action !== 'delete');
      const recent = savedCarry ? {
        section:'carry', title:savedCarry.title || savedCarry.target?.title, date:savedCarry.date || savedCarry.target?.date,
      } : null;
      const query = request.normalize('NFKC').toLowerCase();
      const candidates = window.easyEverydayAssistant.records(null,null).sort((a,b) => {
        const rank = item => (item.title && query.includes(item.title.normalize('NFKC').toLowerCase()) ? 8 : 0) +
          (item.section === 'carry' || item.section === 'location' ? 4 : 0);
        return rank(b) - rank(a) || (b.date || '').localeCompare(a.date || '');
      }).slice(0,60);
      const response = await fetch('/api/assistant/draft', {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({
          message:request, locale:document.documentElement.lang,
          timeZone:Intl.DateTimeFormat().resolvedOptions().timeZone,
          labels:window.easyEverydayAssistant.labels(), draft:prior?.action === 'create' && !prior.status ? prior : null,
          followUp:context ? {request:context.request,turns:answers} : null,
          recent, candidates:candidates.map(({section,title,date,displayTitle})=>({section,title:String(displayTitle || title).slice(0,160),date})),
        }),
      });
      if (!response.ok) throw new Error(response.status === 503 ? 'offline' : 'request failed');
      const result = await response.json();
      const sentAt = Date.now();
      const operations = result.operations?.map(operation => ({...operation, matchedRecords:(operation.matches || []).map(index => candidates[index]).filter(Boolean)}));
      if (!Array.isArray(operations) || !operations.length) throw new Error('No operations');
      if (operations.length > 1) {
        pending = null;
        if (context?.question) activeContext = {...context,turns:answers,question:null};
        messages.push({operations, index:0, sentAt, contextId:context?.question ? context.id : null});
      } else if (operations[0].kind === 'clarify') {
        activeContext = {id:context?.id || sentAt,request:context?.request || request,
          turns:answers || [],question:operations[0].question};
        messages.push({reply:operations[0].question, sentAt});
      } else {
        const operation = operations[0];
        const revising = prior?.action === 'create' && !prior.status && operation.kind === 'create' && operation.revisesDraft;
        if (revising) {
          const changes = Object.fromEntries(Object.entries(operation).filter(([,value]) => value != null));
          const next = {...prior, ...changes, section:prior.section, editing:false, sentAt};
          if (context?.question) { next.contextId = context.id; activeContext = {...context,turns:answers,question:null}; }
          if (prior === batchDraft) activeBatch.current = next;
          else {
            const index = messages.indexOf(prior);
            if (index !== -1) messages.splice(index,1);
            messages.push(next);
            pending = next;
          }
        } else {
          const next = resolveOperation(operation,operation.matchedRecords);
          if (context?.question && next.action) {
            next.contextId = context.id;
            activeContext = {...context,turns:answers,question:null};
          }
          if (context?.question && next.action === 'read') activeContext = null;
          pending = next.action === 'create' ? next : null;
          messages.push(next);
        }
      }
      succeeded = true;
    } catch {
      // Keep the original message visible and let the user retry it in place.
    } finally {
      finishRequest(entry,succeeded);
    }
  }
  function applyCopy() {
    const c = ui();
    launch.innerHTML = icon('sparkle');
    launch.setAttribute('aria-label',c.open);
    get('#ee-assistant-heading').textContent = c.assistant;
    get('[data-copy="preview"]').textContent = c.preview;
    for (const [selector,key] of [['.ee-close','close'],['.ee-voice','voice'],['.ee-attach','attach'],['.ee-send','send']]) {
      get(selector).setAttribute('aria-label',c[key]);
      get(selector).title = c[key];
    }
    thread.setAttribute('aria-label',c.assistant);
    get('.ee-compose-example').textContent = ({
      en:'Try typing “Remind me to do something at a specific time.”',
      'zh-CN':'试试说：下周三晚上换床单',
      'zh-TW':'試試說：下週三晚上換床單',
    })[document.documentElement.lang] ?? c.placeholder;
    input.placeholder = c.placeholder;
    input.setAttribute('aria-label',c.placeholder);
    if (!root.hidden) render();
  }
  let closingTimer;
  function finishClose() {
    clearTimeout(closingTimer);
    root.hidden = true;
    root.classList.remove('is-closing');
    document.body.classList.remove('ee-assistant-open');
    launch.focus({preventScroll:true});
  }

  function close() {
    if (root.hidden || root.classList.contains('is-closing')) return;
    stopVoice();
    input.blur();
    launch.setAttribute('aria-expanded','false');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finishClose();
      return;
    }
    root.classList.add('is-closing');
    closingTimer = setTimeout(finishClose,300);
  }

  panel.addEventListener('animationend',event=>{
    if (event.target === panel && event.animationName === 'ee-assistant-exit' &&
        root.classList.contains('is-closing')) finishClose();
  });
  launch.onclick = () => {
    if (!root.hidden) return;
    root.hidden = false;
    launch.setAttribute('aria-expanded','true');
    updateViewport();
    render();
    thread.scrollTop = thread.scrollHeight;
    get('.ee-close').focus({preventScroll:true});
  };
  get('.ee-close').onclick = close;
  get('.ee-assistant-shade').onclick = () => { if (mobile.matches) close(); };
  root.addEventListener('keydown', event => { if (event.key === 'Escape' && !clearDialog.open && !event.defaultPrevented) close(); });
  get('.ee-voice').setAttribute('aria-pressed','false');
  get('.ee-voice').onclick = () => {
    if (recognition?.recorder?.state === 'recording') recognition.recorder.stop();
    else if (!recognition) startVoice();
  };
  root.querySelector('.ee-attach').onclick = () => { if (!sending) attachment.click(); };
  attachment.onchange = () => {
    selectedFile = attachment.files[0] || null;
    note.replaceChildren();
    if (selectedFile) note.append(document.createTextNode(`${mediaCopy().image}: ${selectedFile.name} `),
      button(ui().clear, () => { selectedFile = null; attachment.value = ''; note.replaceChildren(); }));
  };
  composer.onsubmit = event => { event.preventDefault(); send(input.value.trim()); };
  let renderedLanguage = document.documentElement.lang;
  new MutationObserver(() => {
    if (document.documentElement.lang === renderedLanguage) return;
    renderedLanguage = document.documentElement.lang;
    applyCopy();
  }).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  placeLaunch();
  applyCopy();
})();
