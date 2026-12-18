(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (v = '') => String(v).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const key = d => d.toISOString().slice(0, 10);
  const parseDay = s => new Date(`${s}T12:00:00`);
  const today = new Date(); today.setHours(12, 0, 0, 0);
  const nextLocalMidnight = new Date(); nextLocalMidnight.setHours(24, 0, 1, 0);
  setTimeout(() => location.reload(), Math.max(1000, nextLocalMidnight.getTime() - Date.now()));
  const uid = () => `${Date.now()}${Math.random().toString(16).slice(2)}`;
  const defaults = () => ({
    todos: [], carry: [],
    checks: [], assets: [], expenses: []
  });
  const read = () => { try { return JSON.parse(localStorage.getItem('gentle-static')) || {}; } catch { return {}; } };
  const store = read();
  const readExtra=()=>{try{return JSON.parse(localStorage.getItem('gentle-extra'))||{}}catch{return {}}};
  const extra=readExtra();
  extra.schedule ||= Array.from({length:7},()=>[]);
  extra.todoCats ||= [['作业','#8e82c4'],['商务','#68a4b8'],['日常','#e19b72'],['预约','#c97fa0'],['其他','#8da17e']];
  extra.expenseCats ||= [['饮食','#ef9d88'],['美妆','#c799c7'],['衣装','#eab1c4'],['出行','#77aeb9'],['游戏','#9b9bd1'],['其他','#d2aa73']];
  let selected = key(today), shown = new Date(today), pending = null, expenseCat = '饮食', todoCat = '日常';
  const day = (k = selected) => store[k] ||= defaults();
  const datePlus=(date,n)=>{const d=parseDay(date);d.setDate(d.getDate()+n);return key(d)};
  function ensureReminders(){let changed=false;extra.lastTimes?.forEach(x=>{if(!x.intervalDays||!x.nextDue)return;const current=key(today),target=current>=x.nextDue?current:x.nextDue;if(selected!==target)return;for(const [k,d] of Object.entries(store)){if(k<target&&d.todos?.some(t=>t.reminderId===x.id&&!t.done)){d.todos=d.todos.filter(t=>t.reminderId!==x.id);changed=true}}const d=day(target);if(!d.todos.some(t=>t.reminderId===x.id)){d.todos.push({id:uid(),reminderId:x.id,text:x.name,cat:'其他',done:false});changed=true}});if(changed)save()}
  let syncReady=false,syncTimer=null,syncing=false,syncPulling=false,syncDirty=false;
  const queueSync=()=>{syncDirty=true;if(!syncReady)return;clearTimeout(syncTimer);syncTimer=setTimeout(pushSync,450)};
  const save = () => {localStorage.setItem('gentle-static', JSON.stringify(store));queueSync()};
  const saveExtra=()=>{localStorage.setItem('gentle-extra',JSON.stringify(extra));queueSync()};
  const cnDate = d => `${d.getFullYear()}年${d.getMonth()+1}月${d.getDate()}日`;
  const weekdays = '日一二三四五六';
  if(!Array.isArray(extra.checkTemplates)){
    extra.checkTemplates=[];
    Object.entries(store).sort(([a],[b])=>a.localeCompare(b)).forEach(([date,data])=>(data.checks||[]).forEach(x=>{if(!extra.checkTemplates.some(t=>t.id===x.id||t.text===x.text))extra.checkTemplates.push({id:x.id||uid(),text:x.text,important:!!x.important,start:date,repeat:'daily',weekdays:[]})}));
  }
  if(!Array.isArray(extra.assetDefs)){
    extra.assetDefs=[];
    Object.entries(store).sort(([a],[b])=>a.localeCompare(b)).forEach(([date,data])=>(data.assets||[]).forEach(a=>{if(!extra.assetDefs.some(x=>x.name===a.name))extra.assetDefs.push({id:a.id||uid(),name:a.name||'未命名项目',start:date})}));
  }
  const normalizeAssetName=name=>String(name||'').trim().replace(/\s+/g,' ').toLocaleLowerCase();
  function normalizeAssets(stateStore=store,stateExtra=extra){
    const defs=Array.isArray(stateExtra.assetDefs)?stateExtra.assetDefs:[],kept=[],byName=new Map(),idMap=new Map();
    defs.slice().sort((a,b)=>(a.start||'').localeCompare(b.start||'')).forEach(def=>{const n=normalizeAssetName(def.name||'未命名项目');let base=byName.get(n);if(!base){base={...def,name:(def.name||'未命名项目').trim(),start:def.start||key(today),end:def.end||null};byName.set(n,base);kept.push(base)}else{base.start=[base.start,def.start].filter(Boolean).sort()[0]||base.start;if(def.end)base.end=!base.end?def.end:[base.end,def.end].sort()[0];idMap.set(def.id,base.id)}});
    Object.values(stateStore||{}).forEach(d=>(d.assets||[]).forEach(a=>{if(idMap.has(a.id))a.id=idMap.get(a.id);const def=byName.get(normalizeAssetName(a.name));if(def){a.id=def.id;a.name=def.name}}));stateExtra.assetDefs=kept;return {store:stateStore,extra:stateExtra};
  }
  normalizeAssets();
  extra.shoppingList ||= '';
  extra.activeTool ||= 'shopping';
  extra.whereItems ||= [];
  extra.lastTimes ||= [];
  extra.carryDefaults ||= [];
  extra.profile ||= {name:'轻轻生活家',bio:'认真生活，也允许自己慢一点。',avatar:''};
  save();saveExtra();

  const icons = {
    home:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z"/></svg>',
    records:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"/><path d="M8 3v18M12 8h5M12 12h5M12 16h3"/></svg>',
    tools:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 4 5 5L9 20H4v-5Z"/><path d="m13 6 5 5M6 4v4M4 6h4M18 16v4M16 18h4"/></svg>',
    settings:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.6v-.2h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1Z"/></svg>',
    clock:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    pin:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    check:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg>',
    sparkle:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 1.4 4.1L17.5 9l-4.1 1.9L12 15l-1.4-4.1L6.5 9l4.1-1.9Z"/></svg>',
    lock:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/></svg>',
    trash:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V4h6v3M7 7l1 14h8l1-14M10 11v6M14 11v6"/></svg>'
  };
  const iconizeDeletes=(root=document)=>$$('button',root).forEach(b=>{if(/^删除(?:这个项目)?$/.test(b.textContent.trim())){b.classList.add('del');b.setAttribute('aria-label',b.textContent.trim());b.innerHTML=icons.trash}});
  new MutationObserver(records=>records.forEach(r=>r.addedNodes.forEach(n=>{if(n.nodeType===1)iconizeDeletes(n)}))).observe(document.body,{childList:true,subtree:true});iconizeDeletes();
  const navs = [['home','主页'],['records','记录'],['tools','工具'],['settings','设置']];
  const navHTML = navs.map(([id,label]) => `<button data-page="${id}" class="nav ${id==='home'?'active':''}">${icons[id]}<span>${label}</span></button>`).join('');
  $('#desktopNav').innerHTML = navHTML; $('#mobileNav').innerHTML = navHTML;
  $$('[data-page]').forEach(b => b.onclick = () => {
    $$('.page').forEach(p => p.classList.toggle('active', p.id === b.dataset.page));
    $$('[data-page]').forEach(x => x.classList.toggle('active', x.dataset.page === b.dataset.page));
    window.scrollTo({top:0, behavior:'smooth'});
    randomizeCharacters();
  });

  const todoCats=extra.todoCats;
  extra.archivedColors ||= {todo:{},food:{},expense:{}};
  const label=(name,color)=>`<span class="colorTag" style="--tag:${color}"><i></i>${esc(name)}</span>`;
  const colorFor=(kind,name,list)=>list.find(x=>x[0]===name)?.[1]||extra.archivedColors[kind]?.[name]||'#8da17e';
  const checkApplies=(x,k)=>{if(k<x.start)return false;const dow=parseDay(k).getDay();return x.repeat==='daily'||(x.repeat==='once'&&k===x.start)||(x.repeat==='weekly'&&(x.weekdays||[]).includes(dow))};
  const hasCheckName=x=>typeof x.text==='string' && x.text.trim()!=='' && x.text!=='新的待确认事项' && x.text!=='未命名事项';
  const checksFor=(k=selected)=>{
    const templates=extra.checkTemplates.filter(x=>hasCheckName(x)&&checkApplies(x,k)).map(x=>{const state=(store[k]?.checks||[]).find(s=>s.id===x.id);return {...x,done:!!state?.done}});
    const ids=new Set(extra.checkTemplates.map(x=>x.id));const legacy=(store[k]?.checks||[]).filter(x=>!ids.has(x.id)&&hasCheckName(x));return [...templates,...legacy];
  };
  const setCheckDone=(item,done)=>{let state=day().checks.find(x=>x.id===item.id);if(!state){state={id:item.id,text:item.text,important:item.important,done:false};day().checks.push(state)}state.done=done;save()};
  const assetRecord=(def,k=selected)=>(store[k]?.assets||[]).find(x=>x.id===def.id||x.name===def.name);
  const ensureAssetRecord=(def,k=selected)=>{const d=day(k);let item=d.assets.find(x=>x.id===def.id||x.name===def.name);if(!item){item={id:def.id,name:def.name,value:0};d.assets.push(item)}return item};
  function renderCalendar() {
    const y = shown.getFullYear(), m = shown.getMonth();
    $('#month').textContent = `${y}年 ${m+1}月`;
    const first = new Date(y,m,1).getDay(), total = new Date(y,m+1,0).getDate();
    let html = '<span></span>'.repeat(first);
    for (let n=1;n<=total;n++) {
      const d = new Date(y,m,n,12), k = key(d), info = store[k];
      const complete = d<today;
      const marks=[...new Set((info?.todos||[]).map(t=>t.cat||'日常'))].map(cat=>[cat,colorFor('todo',cat,todoCats)]);
      html += `<button data-date="${k}" class="${k===selected?'selected ':''}${k===key(today)?'today ':''}"><span class="notranslate" translate="no">${n}</span>${complete?`<i class="pastMascot" style="${calendarMascot(k)}"></i>`:''}${marks.length?`<b class="dayMarks">${marks.map(x=>`<i style="background:${x[1]}"></i>`).join('')}</b>`:''}</button>`;
    }
    $('#days').innerHTML = html;
    $$('[data-date]').forEach(b => b.onclick = () => { selected=b.dataset.date; render(); });
  }
  $('#prev').onclick=()=>{shown=new Date(shown.getFullYear(),shown.getMonth()-1,1,12);renderCalendar()};
  $('#next').onclick=()=>{shown=new Date(shown.getFullYear(),shown.getMonth()+1,1,12);renderCalendar()};
  function setCalendarCollapsed(collapsed){$('.calendar').classList.toggle('isCollapsed',collapsed);$('#calendarToggle').textContent=collapsed?'展开日历':'收起日历';$('#calendarToggle').setAttribute('aria-expanded',String(!collapsed));localStorage.setItem('gentle-calendar-collapsed',collapsed?'1':'0')}
  setCalendarCollapsed(localStorage.getItem('gentle-calendar-collapsed')==='1');
  $('#calendarToggle').onclick=()=>setCalendarCollapsed(!$('.calendar').classList.contains('isCollapsed'));

  function renderTop() {
    const d=parseDay(selected), checks=checksFor(), done=checks.filter(x=>x.done).length, pct=checks.length?Math.round(done/checks.length*100):0;
    $('#state').textContent = selected===key(today)?'今天':d<today?'历史归档':'未来安排';
    $('#date').textContent=cnDate(d); $('#week').textContent=`星期${weekdays[d.getDay()]}`;
    $('#bar').style.width=`${pct}%`; $('#progress').textContent=`今日确认 ${done}/${checks.length} · ${pct}%`;
    $('#reportBtn').classList.toggle('visible',d<today);
  }
  function assistantRecords(section, date) {
    const records = [];
    const todayKey = key(today);
    for (const [dayKey, data] of Object.entries(store)) {
      if (date && dayKey !== date) continue;
      if (!section || section === 'todo') {
        for (const item of data.todos || []) records.push({
          section:'todo', date:dayKey, id:item.id, title:item.text, time:item.time || null, label:item.cat || null,
        });
      }
      if (!section || section === 'expense') {
        for (const item of data.expenses || []) records.push({
          section:'expense', date:dayKey, id:item.id, title:item.merchant || item.note || item.cat,
          amount:item.amount, label:item.cat, description:item.note || '',
        });
      }
      if (!section || section === 'carry') {
        for (const item of data.carry || []) {
          if (!item.hidden) records.push({section:'carry', date:dayKey, id:item.id, title:item.text, time:null, place:item.position || null, recurring:extra.carryDefaults.some(record => record.id === item.id)});
        }
      }
    }
    if (!section || section === 'asset') {
      for (const def of extra.assetDefs) {
        const dayKey = date || Object.keys(store).filter(k => k <= todayKey && assetRecord(def,k)).sort().at(-1) || todayKey;
        if (def.start <= dayKey && (!def.end || dayKey < def.end)) {
          records.push({section:'asset', date:dayKey, id:def.id, title:def.name, amount:assetRecord(def,dayKey)?.value ?? null});
        }
      }
    }
    if (!section || section === 'location') {
      for (const item of extra.whereItems) records.push({section:'location', date:null, id:item.id, title:item.name, place:item.place});
    }
    if (!section || section === 'lastTime') {
      for (const item of extra.lastTimes) if (!date || date === item.date) {
        records.push({section:'lastTime', date:item.date, id:item.id, title:item.name, intervalDays:item.intervalDays || null});
      }
    }
    if ((!section || section === 'note') && (!date || date === todayKey)) {
      (store[todayKey]?.forgetNote || '').split('\n').forEach((title, id) => {
        if (title.trim()) records.push({section:'note', date:todayKey, id, title, time:null});
      });
    }
    if (!section || section === 'confirmation') {
      for (const item of extra.checkTemplates.filter(hasCheckName)) {
        if (!date || checkApplies(item, date)) records.push({
          section:'confirmation', date:item.start, id:item.id, title:item.text, time:null, important:!!item.important,
          displayTitle:[...document.querySelectorAll('[data-check]')].find(button=>button.dataset.check===String(item.id))?.nextElementSibling?.textContent || item.text,
        });
      }
    }
    if (!section || section === 'shopping') {
      extra.shoppingList.split('\n').forEach((title, id) => {
        if (title.trim()) records.push({section:'shopping', date:null, id, title, time:null});
      });
    }
    return records;
  }

  function applyAssistantOperation(operation) {
    const {action, section, title, date, target, label, time, amount, place, intervalDays} = operation;
    if (!['create','update','delete'].includes(action) || !['todo','carry','note','shopping','confirmation','expense','asset','location','lastTime'].includes(section)) return false;
    const current = target && assistantRecords(section, target.date).find(record =>
      record.id === target.id && record.title === target.title && record.time === target.time && record.label === target.label && record.important === target.important && record.amount === target.amount && (record.place ?? null) === (target.place ?? null) && record.intervalDays === target.intervalDays && record.recurring === target.recurring);
    if (action !== 'create' && !current) return false;
    if (action === 'create' && !title?.trim()) return false;
    const dayKey = date || current?.date || key(today);
    if (section === 'todo' && action === 'create') return window.easyEverydayAssistant.addConfirmedTask(operation);
    if (section === 'note' && dayKey !== key(today)) return false;

    if (section === 'expense') {
      const source = current ? day(current.date).expenses : null;
      const index = source?.findIndex(item => item.id === current.id);
      if (action === 'delete') source.splice(index,1);
      else {
        if (amount != null && (!Number.isFinite(amount) || amount <= 0)) return false;
        const existing = source?.[index];
        const merchant = title || existing?.merchant || '';
        const value = amount ?? existing?.amount;
        if (!Number.isFinite(value) || value <= 0) return false;
        const item = {...existing, id:existing?.id ?? uid(), merchant, merchantKey:canonicalMerchant(merchant),
          amount:value, note:operation.description || existing?.note || '', cat:cats.some(([name]) => name === label) ? label : existing?.cat || expenseCat};
        if (source) source.splice(index,1);
        (day(dayKey).expenses ||= []).push(item);
      }
      save();
      render();
      return true;
    }
    if (section === 'asset') {
      const def = current && extra.assetDefs.find(item => item.id === current.id);
      if (action === 'delete') {
        if (def.start === current.date) {
          extra.assetDefs = extra.assetDefs.filter(item => item.id !== def.id);
          for (const data of Object.values(store)) data.assets = (data.assets || []).filter(item => item.id !== def.id);
        } else def.end = current.date;
      } else {
        if (amount != null && (!Number.isFinite(amount) || amount < 0)) return false;
        if (action === 'create' && (amount == null || extra.assetDefs.some(item => !item.end && normalizeAssetName(item.name) === normalizeAssetName(title)))) return false;
        const asset = def || {id:uid(), name:title, start:dayKey};
        if (!def) extra.assetDefs.push(asset);
        if (title && def && title !== def.name) {
          asset.name = title;
          for (const data of Object.values(store)) for (const item of data.assets || []) if (item.id === asset.id) item.name = title;
        }
        if (amount != null) ensureAssetRecord(asset, date || key(today)).value = amount;
      }
      save(); saveExtra(); render();
      return true;
    }
    if (section === 'location' || section === 'lastTime') {
      const isLocation = section === 'location';
      const list = isLocation ? extra.whereItems : extra.lastTimes;
      const index = current ? list.findIndex(item => item.id === current.id) : -1;
      if (action === 'delete') list.splice(index,1);
      else {
        const item = index < 0 ? {id:uid(),name:title} : list[index];
        if (isLocation && !place && !item.place) return false;
        if (index < 0 && list.some(record => record.name === title)) return false;
        if (title) item.name = title;
        if (isLocation) item.place = place || item.place;
        else {
          item.date = dayKey;
          if (Number.isInteger(intervalDays) && intervalDays > 0) item.intervalDays = intervalDays;
          if (item.intervalDays) item.nextDue = datePlus(dayKey,item.intervalDays);
        }
        if (index < 0) list.unshift(item);
      }
      saveExtra(); render();
      return true;
    }
    if (section === 'confirmation') {
      if (action === 'create') {
        if (typeof operation.important !== 'boolean') return false;
        extra.checkTemplates.push({id:uid(), text:title, important:operation.important, start:dayKey, repeat:'daily', weekdays:[]});
      } else {
        const index = extra.checkTemplates.findIndex(item => item.id === current.id);
        if (index < 0) return false;
        const item = extra.checkTemplates[index];
        if (action === 'delete') deleteCheckTemplate(item.id);
        else {
          if (title) item.text = title;
          if (date) item.start = date;
          if (typeof operation.important === 'boolean') item.important = operation.important;
          item.assistantUpdatedAt = Date.now();
          for (const data of Object.values(store)) {
            const check = data.checks?.find(record=>record.id===item.id);
            if (check) { check.text=item.text; check.important=item.important; }
          }
          save();
        }
      }
      saveExtra();
      render();
      return true;
    }
    if (section === 'shopping' || section === 'note') {
      const shopping = section === 'shopping';
      const note = shopping ? extra.shoppingList : day(dayKey).forgetNote || '';
      const lines = note ? note.split('\n') : [];
      if (action === 'create') lines.push(title);
      if (action === 'update') lines[current.id] = title || current.title;
      if (action === 'delete') lines.splice(current.id, 1);
      if (shopping) {
        extra.shoppingList = lines.join('\n');
        $('#shoppingList').value = extra.shoppingList;
        saveExtra();
      } else {
        day(dayKey).forgetNote = lines.join('\n');
        save();
        renderForget();
      }
      return true;
    }

    const field = section === 'todo' ? 'todos' : 'carry';
    if (action === 'create') {
      const id = uid();
      (day(dayKey).carry ||= []).push({id,text:title,packed:false,position:place || '',hidden:false});
      if (operation.recurring === true) {
        extra.carryDefaults.push({id,text:title,start:dayKey});
        saveExtra();
      }
    } else {
      const source = day(current.date)[field];
      const index = source.findIndex(item => item.id === current.id);
      const item = source[index];
      if (!item) return false;
      const recurring = section === 'carry' && extra.carryDefaults.some(record => record.id === item.id);
      if (action === 'delete') {
        if (recurring) item.hidden = true;
        else source.splice(index, 1);
      } else {
        if (recurring && dayKey !== current.date) return false;
        if (title) item.text = title;
        if (section === 'carry' && place) item.position = place;
        if (section === 'carry' && (operation.recurring !== undefined || recurring)) {
          const def = extra.carryDefaults.find(record => record.id === item.id);
          if (operation.recurring === false && def) extra.carryDefaults = extra.carryDefaults.filter(record => record.id !== item.id);
          else if (def) def.text = item.text;
          else if (operation.recurring === true) extra.carryDefaults.push({id:item.id,text:item.text,start:dayKey});
          saveExtra();
        }
        if (section === 'todo' && time) item.time = time;
        if (section === 'todo' && todoCats.some(([name]) => name === label)) item.cat = label;
        if (dayKey !== current.date) {
          source.splice(index, 1);
          (day(dayKey)[field] ||= []).push(item);
        }
      }
    }
    save();
    render();
    return true;
  }

  function importAssistantTimetable({semesterStart,semesterEnd,classes}) {
    const validDay = date => {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
      const utc = new Date(date + 'T00:00:00Z');
      return Number.isFinite(utc.getTime()) && utc.toISOString().slice(0,10) === date;
    };
    const validTime = value => /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value);
    if (scheduleSnapshot || !validDay(semesterStart) || !validDay(semesterEnd) || semesterStart > semesterEnd ||
        !Array.isArray(classes) || !classes.length || classes.length > 40 ||
        classes.some(row => !Number.isInteger(row.weekday) || row.weekday < 0 || row.weekday > 6 ||
          typeof row.name !== 'string' || !row.name.trim() || !validTime(row.start) || !validTime(row.end) || row.start >= row.end)) return false;
    for (const row of classes) {
      const item = {name:row.name.trim(),time:row.start + '–' + row.end,place:row.room?.trim() || '',semesterStart,semesterEnd};
      const slot = extra.schedule[row.weekday] ||= [];
      if (!slot.some(existing=>['name','time','place','semesterStart','semesterEnd'].every(field=>existing[field]===item[field]))) {
        slot.push(item);
      }
    }
    saveExtra();
    renderSchedule();
    return true;
  }
  function labelColorForNewTag(tags) {
    const palette = ['#d7b337','#d36961','#55a99e','#a87758','#95ad57','#74808e',
      '#c49742','#6292ab','#9d76b7','#c9759c','#d98b5e','#789b72','#8e8e8e'];
    const hue = color => {
      if (!/^#[a-f0-9]{6}$/i.test(color)) return null;
      const [r,g,b] = color.slice(1).match(/../g).map(hex=>parseInt(hex,16));
      const max = Math.max(r,g,b), min = Math.min(r,g,b), delta = max-min;
      if (delta < 18) return null;
      return ((max===r ? (g-b)/delta : max===g ? 2+(b-r)/delta : 4+(r-g)/delta)*60+360)%360;
    };
    const used = tags.map(([,color])=>color.toLowerCase());
    const hues = used.map(hue).filter(value=>value!==null);
    const score = color => {
      const angle = hue(color);
      if (angle===null) return used.some(color=>hue(color)===null) ? 0 : 45;
      return hues.length ? Math.min(...hues.map(h=>Math.min(Math.abs(h-angle),360-Math.abs(h-angle)))) : 180;
    };
    return palette.filter(color=>!used.includes(color)).sort((a,b)=>score(b)-score(a))[0] ??
      Array.from({length:256},(_,i)=>'#b3' + i.toString(16).padStart(2,'0') + '68').find(color=>!used.includes(color)) ??
      '#8da17e';
  }

  function assistantLabelPlan(operation) {
    const {action,labelScope:scope,title,target} = operation;
    if (!['todo','expense'].includes(scope)) return {error:'scope'};
    const tags = scope==='todo' ? todoCats : cats;
    const field = scope==='todo' ? 'todos' : 'expenses';
    const normalize = value=>String(value || '').normalize('NFKC').trim().toLocaleLowerCase();
    const labels = tags.map(([name,color])=>({name,color}));
    if (action==='read') return {scope,action,labels};
    const newName = String(title || '').trim();
    const priorName = String(target || '').trim();
    if ((action==='create' || action==='update') && (!newName || newName.length>64)) return {error:'name',labels};
    if ((action==='delete' || action==='update') && !priorName) return {error:'target',labels};
    const selector = scope==='todo' ? '[data-todo-cat]' : '[data-ecat]';
    const visibleLabels = [...document.querySelectorAll(selector)];
    const old = tags.find(([name])=>normalize(name)===normalize(priorName)) || tags.find(([name])=>
      visibleLabels.some(button=>(button.dataset.todoCat || button.dataset.ecat)===name && normalize(button.textContent)===normalize(priorName)));
    if (action!=='create' && !old) return {error:'notFound',labels};
    if (action!=='delete' && tags.some(([name])=>name!==old?.[0] && normalize(name)===normalize(newName))) return {error:'duplicate',labels};
    if (action==='create' && tags.length>=80) return {error:'limit',labels};
    const affected = old ? Object.entries(store).sort(([a],[b])=>a.localeCompare(b)).flatMap(([date,data])=>
      (data[field] || []).filter(item=>(item.cat || (scope==='todo' ? '日常' : ''))===old[0]).map(item=>({
        date,id:item.id,title:scope==='todo' ? item.text : item.merchant || item.note || old[0],
        amount:scope==='expense' ? item.amount : null,
      }))) : [];
    return {action,scope,oldName:old?.[0] || '',newName,color:old?.[1] || labelColorForNewTag(tags),affected};
  }

  function applyAssistantLabel(operation,preview) {
    const plan = assistantLabelPlan(operation);
    if (plan.error || JSON.stringify(plan)!==JSON.stringify(preview) || !['create','update','delete'].includes(plan.action)) return false;
    const {action,scope,oldName,newName,color,affected} = plan;
    const tags = scope==='todo' ? todoCats : cats;
    const field = scope==='todo' ? 'todos' : 'expenses';
    if (action==='create') tags.push([newName,color]);
    else {
      const index = tags.findIndex(([name])=>name===oldName);
      if (action==='update') tags[index]=[newName,color];
      else {
        tags.splice(index,1);
        delete extra.archivedColors[scope]?.[oldName];
      }
      const affectedDays = new Map();
      for (const item of affected) {
        if (!affectedDays.has(item.date)) affectedDays.set(item.date,new Set());
        affectedDays.get(item.date).add(item.id);
      }
      for (const [date,ids] of affectedDays) {
        if (action==='delete') store[date][field]=store[date][field].filter(item=>!ids.has(item.id));
        else for (const item of store[date][field]) if (ids.has(item.id)) item.cat=newName;
      }
    }
    if (scope==='todo' && !tags.some(([name])=>name===todoCat)) todoCat=action==='update' ? newName : tags[0]?.[0] || '';
    if (scope==='expense' && !tags.some(([name])=>name===expenseCat)) expenseCat=action==='update' ? newName : tags[0]?.[0] || '';
    save();
    saveExtra();
    render();
    if ($('#tagManager').classList.contains('open')) renderTagManager();
    return true;
  }

  window.easyEverydayAssistant = Object.freeze({
    labelPlan:assistantLabelPlan,
    applyLabel:applyAssistantLabel,
    importTimetable:importAssistantTimetable,
    setLanguage:setInterfaceLanguage,
    records: assistantRecords,
    apply: applyAssistantOperation,
    labels: () => todoCats.map(([name]) => name),
    selectedDay: () => selected,
    selectedLabel: () => todoCat,
    addConfirmedTask({title, date, time, label}) {
      if (typeof title !== 'string' || !title.trim()) return false;
      const target = date || selected;
      if (!/^\d{4}-\d{2}-\d{2}$/.test(target)) return false;
      const parsed = new Date(target + 'T00:00:00Z');
      if (!Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== target) return false;
      if (time && !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time)) return false;
      const cat = todoCats.some(([name]) => name === label) ? label : todoCat;
      day(target).todos.push({id:uid(),text:title.trim(),cat,done:false,...(time ? {time} : {})});
      selected=target;
      shown=parseDay(target);
      save();
      document.querySelector('[data-page=home]')?.click();
      render();
      return true;
    }
  });

  function renderTodos() {
    ensureReminders();
    $('#todoCats').innerHTML=todoCats.map(([n,c])=>`<button class="${n===todoCat?'active':''}" style="--tag:${c}" data-todo-cat="${esc(n)}"><i></i>${esc(n)}</button>`).join('')+'<button class="addTag" data-add-tag="todo">编辑标签</button>';
    $$('[data-todo-cat]').forEach(b=>b.onclick=()=>{todoCat=b.dataset.todoCat;renderTodos()});
    $('#todos').innerHTML = day().todos.length ? day().todos.map(t=>{const cat=t.cat||'日常',color=colorFor('todo',cat,todoCats);return `<div class="row ${t.done?'done':''}"><button class="tick" data-tick="${t.id}">${t.done?icons.check:''}</button>${label(cat,color)}<span>${esc(t.text)}</span><button class="del" data-del-todo="${t.id}">${icons.trash}</button></div>`}).join('') : '<p class="empty">这一天还没有特定待办。</p>';
    $$('[data-tick]').forEach(b=>b.onclick=()=>{const t=day().todos.find(x=>x.id===b.dataset.tick);t.done=!t.done;if(t.reminderId&&t.done){const x=extra.lastTimes.find(v=>v.id===t.reminderId);if(x){x.date=selected;x.nextDue=datePlus(selected,x.intervalDays);saveExtra()}}save();render()});
    $$('[data-del-todo]').forEach(b=>b.onclick=()=>{day().todos=day().todos.filter(x=>x.id!==b.dataset.delTodo);save();render()});
  }
  function addTodo(){const i=$('#todo'),v=i.value.trim();if(!v)return;day().todos.push({id:uid(),text:v,cat:todoCat,done:false});i.value='';save();render()}
  $('#addTodo').onclick=addTodo; $('#todo').onkeydown=e=>{if(e.key==='Enter')addTodo()};

  function carryFor(){const d=day();d.carry||=[];extra.carryDefaults.forEach(x=>{if((!x.start||x.start<=selected)&&!d.carry.some(v=>v.id===x.id))d.carry.push({id:x.id,text:x.text,packed:false,position:'',hidden:false})});return d.carry.filter(x=>!x.hidden)}
  function renderCarry(){
    const items=carryFor();$('#carryList').innerHTML=items.map(x=>`<div class="carryRow ${x.packed?'done':''}"><button class="tick" data-carry-check="${x.id}">${x.packed?icons.check:''}</button><span>${esc(x.text)}</span><input data-carry-place="${x.id}" value="${esc(x.position||'')}" placeholder="放在哪里"><button type="button" class="del carryDelete" data-carry-delete="${x.id}" aria-label="删除">${icons.trash}</button></div>`).join('')||'<p class="empty">今天还没有要带的物品。</p>';
    $$('[data-carry-check]').forEach(b=>b.onclick=()=>{const x=day().carry.find(x=>x.id===b.dataset.carryCheck);x.packed=!x.packed;save();renderCarry()});$$('[data-carry-place]').forEach(i=>i.onchange=()=>{day().carry.find(x=>x.id===i.dataset.carryPlace).position=i.value.trim();save()});
    $$('[data-carry-delete]').forEach(b=>b.onclick=()=>{const id=b.dataset.carryDelete;day().carry=day().carry.filter(x=>x.id!==id);extra.carryDefaults=extra.carryDefaults.filter(x=>x.id!==id);save();saveExtra();renderCarry()});
  }
  $('#addCarry').onclick=()=>{const text=$('#carryName').value.trim();if(!text)return;const item={id:uid(),text,packed:false,position:'',hidden:false},items=day().carry||=[];items.push(item);if($('#carryAlways').checked)extra.carryDefaults.push({id:item.id,text});$('#carryName').value='';$('#carryAlways').checked=false;save();saveExtra();renderCarry()};

  function renderChecks() {
    const items=checksFor();
    $('#checks').innerHTML=[false,true].map(important=>`<section class="checkBox ${important?'important':''}"><header>${important?icons.lock:icons.sparkle}<span><b>${important?'重要确认':'轻松打卡'}</b></span></header>${items.filter(c=>c.important===important).map(c=>`<div class="checkRow ${c.done?'done':''}"><button class="tick" data-check="${c.id}">${c.done?icons.check:''}</button><span>${esc(c.text)}</span></div>`).join('')||'<p class="checkEmpty">这一天没有待确认事项</p>'}</section>`).join('');
    $$('[data-check]').forEach(b=>b.onclick=()=>{const c=items.find(x=>x.id===b.dataset.check);if(c.important&&!c.done){pending=c;$('#confirmText').textContent=`确定已经“${c.text}”了吗？`;$('#confirm').classList.add('open')}else{setCheckDone(c,!c.done);render()}});
  }
  $('#cancel').onclick=()=>$('#confirm').classList.remove('open');
  $('#yes').onclick=()=>{if(pending){setCheckDone(pending,true);pending=null;render()}$('#confirm').classList.remove('open')};

  let draftCheck=null;

  function deleteCheckTemplate(id){
    extra.checkTemplates=extra.checkTemplates.filter(item=>item.id!==id);
    for(const data of Object.values(store)){
      if(data.checks) data.checks=data.checks.filter(item=>item.id!==id);
    }
    save();
    saveExtra();
  }

  function renderCheckManager(){
    const rows=draftCheck?[...extra.checkTemplates,draftCheck]:extra.checkTemplates;
    const saveCheckChange=item=>{
      if(item===draftCheck)return;
      item.assistantUpdatedAt=Date.now();
      saveExtra();
      render();
    };
    $('#checkRows').innerHTML=rows.map((x,i)=>`<div class="checkManageRow"><div class="checkManageMain"><input data-check-name="${i}" value="${hasCheckName(x)?esc(x.text):''}" placeholder="待确认名称" aria-label="待确认名称"><select data-check-important="${i}" aria-label="确认类型"><option value="false" ${!x.important?'selected':''}>轻松打卡</option><option value="true" ${x.important?'selected':''}>重要确认</option></select></div><div class="checkManageFoot"><label>开始日期 <input type="date" data-check-start="${i}" value="${esc(x.start || key(today))}" required></label><button class="del" data-delete-template="${i}" aria-label="删除">${icons.trash}</button></div></div>`).join('')||'<p class="empty">还没有待确认事项。</p>';
    $$('[data-check-name]').forEach(el=>{
      el.onchange=()=>{
        const item=rows[+el.dataset.checkName];
        const name=el.value.trim();
        if(!name){el.value=hasCheckName(item)?item.text:'';return}
        item.text=name;
        if(item===draftCheck){
          extra.checkTemplates.push(item);
          draftCheck=null;
        }
        saveCheckChange(item);
      };
      el.onkeydown=event=>{
        if(event.key==='Enter'&&!event.isComposing){event.preventDefault();el.blur()}
      };
    });
    $$('[data-check-important]').forEach(el=>el.onchange=()=>{const item=rows[+el.dataset.checkImportant];item.important=el.value==='true';saveCheckChange(item)});
    $$('[data-check-start]').forEach(el=>el.onchange=()=>{const item=rows[+el.dataset.checkStart];if(!el.value){el.value=item.start||key(today);return}item.start=el.value;saveCheckChange(item)});
    $$('[data-delete-template]').forEach(b=>b.onclick=()=>{
      const item=rows[+b.dataset.deleteTemplate];
      if(item===draftCheck)draftCheck=null;
      else deleteCheckTemplate(item.id);
      renderCheckManager();
      render();
    });
  }
  $('#manageChecks').onclick=()=>{draftCheck=null;renderCheckManager();$('#checkManager').classList.add('open')};
  $('#closeChecks').onclick=()=>{draftCheck=null;$('#checkManager').classList.remove('open')};
  $('#newCheckTemplate').onclick=()=>{
    if(!draftCheck){
      draftCheck={id:uid(),text:'',important:false,start:selected,repeat:'daily',weekdays:[]};
      renderCheckManager();
    }
    const fields=$$('[data-check-name]');
    fields[fields.length-1].focus();
  };

  function renderAssets(){
    const defs=extra.assetDefs.filter(x=>x.start<=selected&&(!x.end||selected<x.end)),prev=new Date(parseDay(selected));prev.setDate(prev.getDate()-1);const prevKey=key(prev);
    $('#assetList').innerHTML=defs.length?defs.map(a=>{const current=assetRecord(a),yesterday=assetRecord(a,prevKey),value=current?.value??0,diff=yesterday?value-yesterday.value:null;return `<section class="asset"><input class="assetName" data-aname="${a.id}" value="${esc(a.name)}"><label>今日数值<input type="number" data-aval="${a.id}" value="${value}"></label><footer><span class="assetDelta ${diff===null?'neutral':diff>=0?'up':'down'}">${diff===null?'暂无昨日数据':`较昨日资产 ${diff>=0?'+':''}${diff.toFixed(2)}`}</span><button class="softBtn" data-asset-trend="${a.id}">⌁ 查看走势</button><button class="softBtn" data-copy="${a.id}">↶ 同昨日</button><button class="dangerBtn del" data-del-asset="${a.id}" aria-label="删除">${icons.trash}</button></footer></section>`}).join(''):'<p class="empty">还没有资产项目，点击右上角新增。</p>';
    $$('[data-aname]').forEach(i=>i.onchange=()=>{const def=extra.assetDefs.find(x=>x.id===i.dataset.aname),old=def.name;def.name=i.value.trim()||old;Object.values(store).forEach(d=>(d.assets||[]).forEach(x=>{if(x.id===def.id||x.name===old){x.id=def.id;x.name=def.name}}));save();saveExtra();renderAssets()});
    $$('[data-aval]').forEach(i=>i.onchange=()=>{const def=extra.assetDefs.find(x=>x.id===i.dataset.aval),item=ensureAssetRecord(def);item.value=Number(i.value)||0;item.name=def.name;save();renderAssets()});
    $$('[data-copy]').forEach(b=>b.onclick=()=>{const def=extra.assetDefs.find(x=>x.id===b.dataset.copy),previous=assetRecord(def,prevKey);if(previous){const item=ensureAssetRecord(def);item.value=previous.value;save();renderAssets()}});
    $$('[data-asset-trend]').forEach(b=>b.onclick=()=>openAssetTrend(b.dataset.assetTrend));
    $$('[data-del-asset]').forEach(b=>b.onclick=()=>{const def=extra.assetDefs.find(x=>x.id===b.dataset.delAsset);if(!def)return;if(def.start===selected){extra.assetDefs=extra.assetDefs.filter(x=>x.id!==def.id);day().assets=day().assets.filter(x=>x.id!==def.id)}else def.end=selected;save();saveExtra();renderAssets()});
  }
  $('#addAsset').onclick=()=>{const def={id:uid(),name:'新项目',start:selected};extra.assetDefs.push(def);ensureAssetRecord(def);save();saveExtra();renderAssets()};

  let trendAssetId='',trendDays=7;
  const trendMoney=n=>Number(n).toLocaleString('zh-CN',{maximumFractionDigits:2});
  function trendPoints(def,days){const start=datePlus(selected,1-days);return Object.entries(store).filter(([date])=>date>=start&&date<=selected).map(([date,d])=>{const row=(d.assets||[]).find(x=>x.id===def.id||normalizeAssetName(x.name)===normalizeAssetName(def.name));return row?{date,value:Number(row.value)||0}:null}).filter(Boolean).sort((a,b)=>a.date.localeCompare(b.date))}
  function renderAssetTrend(){
    if(trendAssetId==='__all__')return renderAllAssetTrend();const def=extra.assetDefs.find(x=>x.id===trendAssetId);if(!def)return;const points=trendPoints(def,trendDays),chart=$('#assetTrendChart');
    $('#assetTrendTitle').textContent=`${def.name} · 走势`;$('#assetTrendRange').textContent=`截至 ${selected}`;$$('[data-trend-days]').forEach(b=>b.classList.toggle('active',+b.dataset.trendDays===trendDays));
    $('#assetTrendLegend').innerHTML='';$('#assetTrendHead').innerHTML='<th>日期</th><th>金额</th><th>涨跌</th>';
    if(!points.length)chart.innerHTML='<p class="empty">这段时间还没有数值记录。</p>';
    else{const W=720,H=280,L=64,R=20,T=24,B=48,vals=points.map(p=>p.value),rawMin=Math.min(...vals),rawMax=Math.max(...vals),spread=Math.max(rawMax-rawMin,Math.max(Math.abs(rawMax),1)*.08),min=rawMin-spread*.18,max=rawMax+spread*.18,x=i=>points.length===1?(L+W-R)/2:L+i*(W-L-R)/(points.length-1),y=v=>T+(max-v)*(H-T-B)/(max-min),line=points.map((p,i)=>`${x(i)},${y(p.value)}`).join(' '),grid=[0,.25,.5,.75,1].map(r=>{const gy=T+r*(H-T-B),v=max-r*(max-min);return `<line x1="${L}" x2="${W-R}" y1="${gy}" y2="${gy}"/><text x="${L-8}" y="${gy+4}" text-anchor="end">${esc(trendMoney(v))}</text>`}).join(''),step=Math.max(1,Math.ceil(points.length/6)),labels=points.map((p,i)=>(i%step===0||i===points.length-1)?`<text x="${x(i)}" y="${H-16}" text-anchor="middle">${p.date.slice(5)}</text>`:'').join(''),dots=points.map((p,i)=>`<circle cx="${x(i)}" cy="${y(p.value)}" r="4"><title>${p.date}：${trendMoney(p.value)}</title></circle>`).join('');chart.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(def.name)}近${trendDays}日走势"><g class="trendGrid">${grid}${labels}</g><polyline class="trendLine" points="${line}"/>${dots}</svg>`}
    $('#assetTrendTable').innerHTML=points.length?points.map((p,i)=>{const diff=i?p.value-points[i-1].value:null;return `<tr><td>${p.date}</td><td>${trendMoney(p.value)}</td><td class="${diff===null?'neutral':diff>=0?'up':'down'}">${diff===null?'—':`${diff>=0?'+':''}${trendMoney(diff)}`}</td></tr>`}).join(''):'<tr><td colspan="3">暂无记录</td></tr>';
  }
  function renderAllAssetTrend(){
    const defs=extra.assetDefs.filter(x=>x.start<=selected&&(!x.end||selected<x.end)),series=defs.map((def,i)=>({def,color:`var(--trend-${i%8})`,points:trendPoints(def,trendDays)})).filter(x=>x.points.length),all=series.flatMap(x=>x.points),chart=$('#assetTrendChart');
    $('#assetTrendTitle').textContent='全部资产 · 对比走势';$('#assetTrendRange').textContent=`截至 ${selected}`;$$('[data-trend-days]').forEach(b=>b.classList.toggle('active',+b.dataset.trendDays===trendDays));$('#assetTrendHead').innerHTML='<th>资产</th><th>起始值</th><th>最新值</th><th>涨跌</th>';
    $('#assetTrendLegend').innerHTML=series.map(s=>`<span><i style="background:${s.color}"></i>${esc(s.def.name)}</span>`).join('');
    if(!all.length)chart.innerHTML='<p class="empty">这段时间还没有资产数值记录。</p>';
    else{const W=720,H=300,L=64,R=20,T=24,B=48,vals=all.map(p=>p.value),rawMin=Math.min(...vals),rawMax=Math.max(...vals),spread=Math.max(rawMax-rawMin,Math.max(Math.abs(rawMax),1)*.08),min=rawMin-spread*.18,max=rawMax+spread*.18,start=parseDay(datePlus(selected,1-trendDays)).getTime(),end=parseDay(selected).getTime(),x=d=>L+(parseDay(d).getTime()-start)*(W-L-R)/Math.max(1,end-start),y=v=>T+(max-v)*(H-T-B)/(max-min),grid=[0,.25,.5,.75,1].map(r=>{const gy=T+r*(H-T-B),v=max-r*(max-min);return `<line x1="${L}" x2="${W-R}" y1="${gy}" y2="${gy}"/><text x="${L-8}" y="${gy+4}" text-anchor="end">${esc(trendMoney(v))}</text>`}).join(''),dates=Array.from({length:Math.min(6,trendDays)},(_,i)=>datePlus(datePlus(selected,1-trendDays),Math.round(i*(trendDays-1)/(Math.min(6,trendDays)-1)))),labels=dates.map(d=>`<text x="${x(d)}" y="${H-16}" text-anchor="middle">${d.slice(5)}</text>`).join(''),lines=series.map(s=>`<polyline class="trendLine" style="stroke:${s.color}" points="${s.points.map(p=>`${x(p.date)},${y(p.value)}`).join(' ')}"/>${s.points.map(p=>`<circle style="stroke:${s.color}" cx="${x(p.date)}" cy="${y(p.value)}" r="4"><title>${esc(s.def.name)} · ${p.date}：${trendMoney(p.value)}</title></circle>`).join('')}`).join('');chart.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="全部资产近${trendDays}日对比走势"><g class="trendGrid">${grid}${labels}</g>${lines}</svg>`}
    $('#assetTrendTable').innerHTML=series.length?series.map(s=>{const first=s.points[0].value,last=s.points.at(-1).value,diff=last-first;return `<tr><td><span class="trendAssetName"><i style="background:${s.color}"></i>${esc(s.def.name)}</span></td><td>${trendMoney(first)}</td><td>${trendMoney(last)}</td><td class="${diff>=0?'up':'down'}">${diff>=0?'+':''}${trendMoney(diff)}</td></tr>`}).join(''):'<tr><td colspan="4">暂无记录</td></tr>';
  }
  function openAssetTrend(id){trendAssetId=id;trendDays=7;renderAssetTrend();$('#assetTrend').classList.add('open')}
  $('#allAssetTrend').onclick=()=>openAssetTrend('__all__');
  $('#closeAssetTrend').onclick=()=>$('#assetTrend').classList.remove('open');$$('[data-trend-days]').forEach(b=>b.onclick=()=>{trendDays=+b.dataset.trendDays;renderAssetTrend()});

  const cats=extra.expenseCats;
  const canonicalMerchant=s=>String(s||'').trim().replace(/\s+/g,' ').toLocaleLowerCase();
  const expenseEntries=()=>Object.entries(store).flatMap(([date,d])=>(d.expenses||[]).map(x=>({date,...x})));
  const expenseMonth=()=>selected.slice(0,7);
  const monthExpenses=()=>expenseEntries().filter(x=>x.date.startsWith(expenseMonth())).sort((a,b)=>b.date.localeCompare(a.date));
  function renderExpenses(){
    $('#expenseCats').innerHTML=cats.map(([n,c])=>`<button class="${n===expenseCat?'active':''}" style="--tag:${c}" data-ecat="${esc(n)}"><i></i>${esc(n)}</button>`).join('')+'<button class="addTag" data-add-tag="expense">编辑标签</button>';
    const entries=monthExpenses(),sums=Object.fromEntries(cats.map(([n])=>[n,0]));entries.forEach(x=>sums[x.cat]=(sums[x.cat]||0)+x.amount);const total=Object.values(sums).reduce((a,b)=>a+b,0);
    let cursor=0,parts=[];cats.forEach(([n,c])=>{const end=cursor+(total?sums[n]/total*360:0);if(end>cursor)parts.push(`${c} ${cursor}deg ${end}deg`);cursor=end});
    $('#donut').style.background=parts.length?`conic-gradient(${parts.join(',')})`:'var(--inner)'; $('#donutSum').textContent=`¥${total.toFixed(2)}`;$('#expenseSum').textContent=`${expenseMonth()} · 共 ${entries.length} 笔`;
    $('#legend').innerHTML=cats.map(([n,c])=>`<span><i style="background:${c}"></i>${esc(n)}<b>¥${sums[n].toFixed(2)}</b></span>`).join('');
    $('#expenses').innerHTML=entries.map(x=>`<div class="row expenseRow" data-exp-row="${x.id}"><div class="expenseView">${label(x.cat,colorFor('expense',x.cat,cats))}<div class="expenseDescription"><b class="expenseMerchant">${esc(x.merchant||'未填写商户')}</b><small class="expenseNote">${esc(x.note||'—')}</small></div><small class="expenseDate">${esc(x.date)}</small><b class="expenseAmount">¥${Number(x.amount).toFixed(2)}</b><button class="expenseEdit" data-edit-exp="${x.id}">编辑</button><button class="del" data-del-exp="${x.id}" aria-label="删除">${icons.trash}</button></div><div class="inlineEdit" hidden><input data-exp-amount="${x.id}" type="number" min="0" step="0.01" value="${x.amount}" aria-label="金额"><input data-exp-merchant="${x.id}" value="${esc(x.merchant||'')}" placeholder="商户"><input data-exp-note="${x.id}" value="${esc(x.note||'')}" placeholder="备注"><select data-exp-cat="${x.id}">${cats.map(([n])=>`<option ${n===x.cat?'selected':''}>${esc(n)}</option>`).join('')}</select><button data-save-exp="${x.id}">保存</button><button data-cancel-exp="${x.id}">取消</button></div></div>`).join('')||'<p class="empty">本月还没有消费记录。</p>';
    $$('[data-ecat]').forEach(b=>b.onclick=()=>{expenseCat=b.dataset.ecat;renderExpenses()});
    $$('[data-del-exp]').forEach(b=>b.onclick=()=>{const found=entries.find(x=>x.id===b.dataset.delExp);if(!found)return;store[found.date].expenses=store[found.date].expenses.filter(x=>x.id!==found.id);save();renderExpenses()});
    $$('[data-edit-exp]').forEach(b=>b.onclick=()=>{const row=b.closest('.expenseRow');row.querySelector('.expenseView').hidden=true;row.querySelector('.inlineEdit').hidden=false});$$('[data-cancel-exp]').forEach(b=>b.onclick=()=>renderExpenses());$$('[data-save-exp]').forEach(b=>b.onclick=()=>{const id=b.dataset.saveExp,found=entries.find(x=>x.id===id),x=store[found?.date]?.expenses.find(v=>v.id===id),amount=Number($(`[data-exp-amount="${id}"]`).value);if(!x||!(amount>0))return;x.amount=amount;x.merchant=$(`[data-exp-merchant="${id}"]`).value.trim();x.merchantKey=canonicalMerchant(x.merchant);x.note=$(`[data-exp-note="${id}"]`).value.trim();x.cat=$(`[data-exp-cat="${id}"]`).value;save();renderExpenses()});
  }
  $('#addExpense').onclick=()=>{const amount=Number($('#amount').value),note=$('#note').value.trim(),merchant=$('#merchant').value.trim();if(!(amount>0))return;day().expenses.push({id:uid(),cat:expenseCat,amount,note,merchant,merchantKey:canonicalMerchant(merchant)});$('#amount').value='';$('#merchant').value='';$('#note').value='';save();renderExpenses()};
  function renderBills(){const month=$('#billMonth').value||expenseMonth(),range=$('#billRange').value,cutoff=new Date(`${month}-01T12:00:00`);if(range!=='month')cutoff.setMonth(cutoff.getMonth()-(Number(range)-1));const earliest=key(cutoff).slice(0,7),cat=$('#billCat').value,merchant=canonicalMerchant($('#billMerchant').value),min=$('#billMin').value,max=$('#billMax').value;const items=expenseEntries().filter(x=>range==='month'?x.date.startsWith(month):x.date.slice(0,7)>=earliest&&x.date.slice(0,7)<=month).filter(x=>(!cat||x.cat===cat)&&(!merchant||canonicalMerchant(x.merchant||'').includes(merchant))&&(min===''||x.amount>=Number(min))&&(max===''||x.amount<=Number(max))).sort((a,b)=>b.date.localeCompare(a.date));$('#billSummary').textContent=`${items.length} 笔 · 合计 ¥${items.reduce((s,x)=>s+Number(x.amount||0),0).toFixed(2)}`;$('#billResults').innerHTML=items.map(x=>`<div class="row expenseRow">${label(x.cat,colorFor('expense',x.cat,cats))}<span><b>${esc(x.merchant||x.note||x.cat)}</b><small>${esc(x.date)}${x.merchant&&x.note?` · ${esc(x.note)}`:''}</small></span><b>¥${Number(x.amount).toFixed(2)}</b></div>`).join('')||'<p class="empty">没有符合条件的账单。</p>'}
  $('#openBills').onclick=()=>{const month=expenseMonth();$('#billMonth').value=month;$('#billCat').innerHTML='<option value="">全部</option>'+cats.map(([n])=>`<option>${esc(n)}</option>`).join('');renderBills();showPage('billsPage')};$('#closeBills').onclick=()=>showPage('records');$$('#billsPage input,#billsPage select').forEach(i=>{i.oninput=renderBills;i.onchange=renderBills});
  document.body.insertAdjacentHTML('afterbegin','<div class="geoShapes" aria-hidden="true"><i class="circle g1"></i><i class="star g2"></i><i class="circle g3"></i><i class="star g4"></i><i class="circle g5"></i><i class="star g6"></i><i class="circle g7"></i><i class="star g8"></i><i class="circle g9"></i><i class="star g10"></i><i class="circle g11"></i><i class="star g12"></i><i class="circle g13"></i></div><div class="themeCharacters" aria-hidden="true"><i></i><i></i><i></i></div>');
  $('.calendar').insertAdjacentHTML('afterbegin','<i class="todayMascot" aria-hidden="true"></i>');
  document.body.insertAdjacentHTML('beforeend','<div class="overlay" id="tagManager"><div class="modal tagModal"><div class="title"><h2 id="tagTitle">编辑标签</h2><button id="closeTags">✕</button></div><div id="tagRows"></div><div class="tagAdd"><input id="newTagName" placeholder="新标签名称"><button id="createTag">添加标签</button></div></div></div>');
  let tagKind='todo';
  const tagTarget=()=>tagKind==='todo'?todoCats:cats;
  const tagField=()=>tagKind==='todo'?'todos':'expenses';
  function renderTagManager(){const target=tagTarget();$('#tagTitle').textContent=`编辑${tagKind==='todo'?'待办':'记账'}标签`;$('#tagRows').innerHTML=target.map((x,i)=>`<div class="tagManageRow"><input type="color" value="${x[1]}" data-tag-color="${i}" aria-label="标签颜色"><input value="${esc(x[0])}" data-tag-name="${i}" aria-label="标签名称"><button data-tag-delete="${i}" ${target.length===1?'disabled':''}>删除</button></div>`).join('');$$('[data-tag-color]').forEach(i=>i.onchange=()=>{target[+i.dataset.tagColor][1]=i.value;saveExtra();render()});$$('[data-tag-name]').forEach(i=>i.onchange=()=>{const idx=+i.dataset.tagName,old=target[idx][0],name=i.value.trim();if(!name||target.some((x,j)=>j!==idx&&x[0]===name)){i.value=old;return}target[idx][0]=name;Object.values(store).forEach(d=>(d[tagField()]||[]).forEach(x=>{if((x.cat||'日常')===old)x.cat=name}));if(todoCat===old)todoCat=name;if(expenseCat===old)expenseCat=name;save();saveExtra();render();renderTagManager()});$$('[data-tag-delete]').forEach(b=>b.onclick=()=>{const idx=+b.dataset.tagDelete,[name,color]=target[idx];if(!confirm(`移除标签“${name}”？旧记录会继续保留这个标签。`))return;extra.archivedColors[tagKind][name]=color;target.splice(idx,1);if(todoCat===name)todoCat=todoCats[0]?.[0]||'';if(expenseCat===name)expenseCat=cats[0]?.[0]||'';saveExtra();render();renderTagManager()})}
  function bindAddTags(){ $$('[data-add-tag]').forEach(b=>b.textContent='编辑标签') }
  document.addEventListener('click',e=>{const b=e.target.closest('[data-add-tag]');if(!b)return;tagKind=b.dataset.addTag;renderTagManager();$('#tagManager').classList.add('open')});
  $('#closeTags').onclick=()=>$('#tagManager').classList.remove('open');$('#tagManager').onclick=e=>{if(e.target===$('#tagManager'))$('#tagManager').classList.remove('open')};$('#createTag').onclick=()=>{const name=$('#newTagName').value.trim(),target=tagTarget(),palette=['#d8a76d','#d8897c','#83a98f','#c78fab','#73a2b6','#9786c4'];if(!name||target.some(x=>x[0]===name))return;target.push([name,palette[target.length%palette.length]]);$('#newTagName').value='';saveExtra();render();renderTagManager()};
  $$('.tabs button').forEach(b=>b.onclick=()=>{$$('.tabs button,.tab').forEach(x=>x.classList.remove('active'));b.classList.add('active');$(`#${b.dataset.tab}`).classList.add('active')});

  const toolViews={shopping:'#shoppingTool',where:'#whereTool',lasttime:'#lastTimeTool',forget:'#forgetTool'};
  const activeTool=()=>Object.hasOwn(toolViews,extra.activeTool)?extra.activeTool:'shopping';
  let pendingTool=activeTool();
  const agoText=date=>{const days=Math.max(0,Math.floor((today-parseDay(date))/86400000));return days===0?'今天':days===1?'昨天':`${days} 天前`};
  document.body.insertAdjacentHTML('beforeend','<div class="overlay" id="lastOptions"><div class="modal compactModal"><div class="title"><h2>多久后提醒</h2><button id="closeLastOptions">✕</button></div><label class="modalField">提醒间隔<input id="lastOptionsInput" inputmode="numeric" placeholder="例如 14天后"></label><button id="saveLastOptions">保存</button></div></div>');
  let editingLastId='';
  function saveLastInterval(id,input){const x=extra.lastTimes.find(v=>v.id===id),raw=input.value.trim(),match=raw.match(/^(\d+)\s*天(?:后)?$/);if(!x)return false;if(raw&&!match){input.setCustomValidity('请输入“14天后”这样的格式');input.reportValidity();return false}input.setCustomValidity('');x.intervalDays=match?Number(match[1]):0;x.nextDue=x.intervalDays?datePlus(x.date,x.intervalDays):null;saveExtra();renderUtilityTools();renderTodos();renderForget();return true}
  function openLastOptions(id){editingLastId=id;const x=extra.lastTimes.find(v=>v.id===id);$('#lastOptionsInput').value=x?.intervalDays?`${x.intervalDays}天后`:'';$('#lastOptions').classList.add('open');setTimeout(()=>$('#lastOptionsInput').focus(),0)}
  $('#closeLastOptions').onclick=()=>$('#lastOptions').classList.remove('open');$('#saveLastOptions').onclick=()=>{if(saveLastInterval(editingLastId,$('#lastOptionsInput')))$('#lastOptions').classList.remove('open')};$('#lastOptions').onclick=e=>{if(e.target===$('#lastOptions'))$('#lastOptions').classList.remove('open')};
  function renderUtilityTools(){
    const q=($('#whereSearch')?.value||'').trim().toLowerCase();$('#whereList').innerHTML=extra.whereItems.filter(x=>!q||`${x.name} ${x.place}`.toLowerCase().includes(q)).map(x=>`<div class="utilityRow"><span><b>${esc(x.name)}</b><small>${esc(x.place)}</small></span><button class="del" data-where-delete="${x.id}" aria-label="删除">${icons.trash}</button></div>`).join('')||'<p class="empty">还没有位置记录。</p>';
    $('#lastList').innerHTML=extra.lastTimes.map(x=>`<div class="utilityRow lastRow"><span><b>${esc(x.name)}</b><small>${esc(x.date)} · ${agoText(x.date)}</small>${x.nextDue?`<small>${esc(x.nextDue)} · ${Math.max(0,Math.round((parseDay(x.nextDue)-today)/86400000))}天后 · 下次 ${esc(x.name)}</small>`:''}</span><label class="lastReminder">多久后提醒？<input data-last-interval="${x.id}" placeholder="例如 14天后" value="${x.intervalDays?`${x.intervalDays}天后`:''}"></label><div class="lastActions"><button class="lastMore" data-last-more="${x.id}" aria-label="提醒设置">•••</button><button data-last-now="${x.id}">记为今天</button><button class="del" data-last-delete="${x.id}" aria-label="删除">${icons.trash}</button></div></div>`).join('')||'<p class="empty">还没有记录过。</p>';
    $$('[data-where-delete]').forEach(b=>b.onclick=()=>{extra.whereItems=extra.whereItems.filter(x=>x.id!==b.dataset.whereDelete);saveExtra();renderUtilityTools()});
    $$('[data-last-now]').forEach(b=>b.onclick=()=>{const x=extra.lastTimes.find(x=>x.id===b.dataset.lastNow);x.date=key(today);if(x.intervalDays)x.nextDue=datePlus(x.date,x.intervalDays);saveExtra();renderUtilityTools()});$$('[data-last-delete]').forEach(b=>b.onclick=()=>{extra.lastTimes=extra.lastTimes.filter(x=>x.id!==b.dataset.lastDelete);saveExtra();renderUtilityTools()});$$('[data-last-interval]').forEach(i=>i.onchange=()=>saveLastInterval(i.dataset.lastInterval,i));$$('[data-last-more]').forEach(b=>b.onclick=()=>openLastOptions(b.dataset.lastMore));
  }
  function renderForget(){const note=(store[key(today)]||{}).forgetNote||'',due=extra.lastTimes.filter(x=>x.nextDue&&x.nextDue<=key(today)&&!(store[key(today)]?.todos||[]).some(t=>t.reminderId===x.id&&t.done)).map(x=>`下次 ${x.name}`),lines=[...note.split('\n').filter(x=>x.trim()),...due];if($('#forgetEditor')!==document.activeElement)$('#forgetEditor').value=note;$('#forgetBubble').classList.toggle('show',lines.length>0);$('#forgetPopupText').innerHTML=lines.map(x=>`<li>${esc(x)}</li>`).join('')}
  function renderTools(){const view=activeTool();Object.entries(toolViews).forEach(([name,id])=>$(id).classList.toggle('active',name===view));$$('[data-tool-choice]').forEach(b=>b.classList.toggle('active',b.dataset.toolChoice===pendingTool));renderUtilityTools();renderForget()}
  $('#shoppingList').value=extra.shoppingList;
  $('#shoppingList').oninput=e=>{extra.shoppingList=e.target.value;saveExtra();$('#shoppingSaved').textContent='已自动保存'};
  $('#whereSearch').oninput=renderUtilityTools;$('#addWhere').onclick=()=>{const name=$('#whereName').value.trim(),place=$('#wherePlace').value.trim();if(!name||!place)return;extra.whereItems.push({id:uid(),name,place});$('#whereName').value='';$('#wherePlace').value='';saveExtra();renderUtilityTools()};
  $('#lastDate').value=key(today);$('#addLast').onclick=()=>{const name=$('#lastName').value.trim(),date=$('#lastDate').value;if(!name||!date)return;const old=extra.lastTimes.find(x=>x.name===name);if(old)old.date=date;else extra.lastTimes.unshift({id:uid(),name,date});$('#lastName').value='';saveExtra();renderUtilityTools()};
  $('#forgetEditor').oninput=e=>{day(key(today)).forgetNote=e.target.value;save();renderForget()};
  let noteDragged=false,notePointer=null,noteOffset={x:0,y:0},noteStart={x:0,y:0};const noteBubble=$('#forgetBubble');try{const pos=JSON.parse(localStorage.getItem('gentle-note-position'));if(pos){noteBubble.style.left=`${pos.x}px`;noteBubble.style.top=`${pos.y}px`;noteBubble.style.right='auto';noteBubble.style.bottom='auto';noteBubble.classList.add('dragged')}}catch{}
  noteBubble.onpointerdown=e=>{notePointer=e.pointerId;noteDragged=false;noteStart={x:e.clientX,y:e.clientY};const r=noteBubble.getBoundingClientRect();noteOffset={x:e.clientX-r.left,y:e.clientY-r.top};noteBubble.setPointerCapture(e.pointerId);noteBubble.classList.add('dragging')};noteBubble.onpointermove=e=>{if(e.pointerId!==notePointer)return;const x=Math.max(8,Math.min(innerWidth-noteBubble.offsetWidth-8,e.clientX-noteOffset.x)),y=Math.max(76,Math.min(innerHeight-noteBubble.offsetHeight-84,e.clientY-noteOffset.y));if(Math.hypot(e.clientX-noteStart.x,e.clientY-noteStart.y)>4)noteDragged=true;noteBubble.style.left=`${x}px`;noteBubble.style.top=`${y}px`;noteBubble.style.right='auto';noteBubble.style.bottom='auto';noteBubble.classList.add('dragged')};noteBubble.onpointerup=e=>{if(e.pointerId!==notePointer)return;noteBubble.releasePointerCapture(e.pointerId);noteBubble.classList.remove('dragging');notePointer=null;if(noteDragged)localStorage.setItem('gentle-note-position',JSON.stringify({x:parseFloat(noteBubble.style.left),y:parseFloat(noteBubble.style.top)}))};noteBubble.onclick=()=>{if(noteDragged){noteDragged=false;return}$('#forgetPopup').classList.add('open')};$('#closeForgetPopup').onclick=()=>$('#forgetPopup').classList.remove('open');$('#editForgetFromPopup').onclick=()=>{$('#forgetPopup').classList.remove('open');extra.activeTool='forget';pendingTool='forget';saveExtra();renderTools();showPage('tools');$$('[data-page]').forEach(x=>x.classList.toggle('active',x.dataset.page==='tools'))};
  const clampNotePosition=()=>{if(!noteBubble.style.left)return;const x=Math.max(8,Math.min(innerWidth-noteBubble.offsetWidth-8,parseFloat(noteBubble.style.left))),y=Math.max(76,Math.min(innerHeight-noteBubble.offsetHeight-84,parseFloat(noteBubble.style.top)));noteBubble.style.left=`${x}px`;noteBubble.style.top=`${y}px`;localStorage.setItem('gentle-note-position',JSON.stringify({x,y}))};addEventListener('resize',clampNotePosition);requestAnimationFrame(clampNotePosition);
  $('#openToolPicker').onclick=()=>{pendingTool=activeTool();renderTools();$('#toolPicker').classList.add('open')};
  $('#closeToolPicker').onclick=()=>$('#toolPicker').classList.remove('open');
  $$('[data-tool-choice]').forEach(b=>b.onclick=()=>{pendingTool=b.dataset.toolChoice;renderTools()});
  $('#confirmTool').onclick=()=>{extra.activeTool=pendingTool;saveExtra();renderTools();$('#toolPicker').classList.remove('open')};
  $('#reportBtn').onclick=()=>{const d=day(),checks=checksFor(),done=checks.filter(x=>x.done).length,pct=checks.length?Math.round(done/checks.length*100):0,total=d.expenses.reduce((s,x)=>s+x.amount,0);$('#reportTitle').textContent=`${cnDate(parseDay(selected))} · 小报告`;$('#score').textContent=`${pct}%`;$('#rTodo').textContent=`${d.todos.filter(x=>x.done).length}/${d.todos.length}`;$('#rMoney').textContent=`¥${total.toFixed(2)}`;$('#rNote').textContent=pct>=75?'今天完成得很稳，剩下的明天再轻轻接住。':'记录本身就是一种整理，今天也已经留下了清晰的足迹。';$('#report').classList.add('open')};
  $('#close').onclick=()=>$('#report').classList.remove('open');
  $$('.overlay').forEach(x=>x.onclick=e=>{if(e.target===x)x.classList.remove('open')});

  const themes=[['mint','薄荷绿','#58a98a'],['blue','雾霭蓝','#6f9eb3'],['purple','芋泥紫','#967fae'],['pink','莓果粉','#c68597'],['forest','墨绿色','#6e9982']];
  const decorAssets={
    cat:{url:'assets/cat-stickers.png',cols:2,rows:3,ratio:1},
    matcha:{url:'assets/matcha-cats.png',cols:3,rows:3,ratio:1.5},
    foodcat:{url:'assets/food-cats.png',cols:3,rows:3,ratio:1.5},
    animals:{url:'assets/animal-alliance.png',cols:3,rows:4,ratio:1},
    mono:{url:'assets/mono-creatures.png',cols:4,rows:4,ratio:1.02},
    colorfun:{url:'assets/color-creatures.png',cols:3,rows:3,ratio:.96}
  };
  function spriteVars(data,cell){const col=cell%data.cols,row=Math.floor(cell/data.cols);return `--sprite:url('${data.url}');--size-x:${data.cols*100}%;--size-y:${data.rows*100}%;--pos-x:${data.cols===1?0:col/(data.cols-1)*100}%;--pos-y:${data.rows===1?0:row/(data.rows-1)*100}%;--ratio:${data.ratio}`}
  function calendarMascot(dateKey){const decor=document.documentElement.dataset.decor,asset=decorAssets[decor]||decorAssets.cat,hash=[...dateKey].reduce((n,c)=>(n*31+c.charCodeAt(0))>>>0,7);return spriteVars(asset,hash%(asset.cols*asset.rows))}
  function randomizeCharacters(){
    const decor=document.documentElement.dataset.decor,asset=decorAssets[decor],box=$('.themeCharacters');
    if(!box)return;
    box.classList.toggle('visible',!!asset);
    const setSprite=(el,data,cell)=>el.setAttribute('style',spriteVars(data,cell));
    const mascotAsset=asset||decorAssets.cat,mascot=$('.todayMascot');setSprite(mascot,mascotAsset,Math.floor(Math.random()*mascotAsset.cols*mascotAsset.rows));
    if(!asset)return;
    const mobile=innerWidth<=780,spots=mobile?[[5,18],[82,38],[9,72],[78,84]]:[[3,18],[88,27],[7,67],[91,78],[76,48]],shuffled=[...spots].sort(()=>Math.random()-.5);
    $$('i',box).forEach((el,i)=>{const spot=shuffled[i];setSprite(el,asset,Math.floor(Math.random()*asset.cols*asset.rows));el.style.left=`${spot[0]}%`;el.style.top=`${spot[1]}%`;el.style.setProperty('--tilt',`${Math.round(Math.random()*14-7)}deg`);el.style.animationDelay=`${i*.7}s`});
  }
  function applyTheme(){const isDark=localStorage.getItem('gentle-dark')==='1';document.documentElement.dataset.theme=localStorage.getItem('gentle-theme')||'mint';document.documentElement.dataset.decor=localStorage.getItem('gentle-decor')||'simple';document.documentElement.dataset.dark=String(isDark);$('.modeText').textContent=isDark?'日间':'夜间';$('.modeIcon').textContent=isDark?'☼':'◐';$$('[data-decor-choice]').forEach(b=>b.classList.toggle('active',b.dataset.decorChoice===document.documentElement.dataset.decor));$$('#themes [data-theme]').forEach(b=>b.classList.toggle('active',document.documentElement.dataset.decor==='simple'&&b.dataset.theme===document.documentElement.dataset.theme));if($('#days').children.length)renderCalendar();randomizeCharacters()}
  $('#themes').innerHTML=themes.map(([id,n,c])=>`<button data-theme="${id}"><i style="background:${c}"></i><span>${n}</span></button>`).join('');
  $$('[data-theme]').forEach(b=>b.onclick=()=>{localStorage.setItem('gentle-theme',b.dataset.theme);localStorage.setItem('gentle-decor','simple');applyTheme()});
  $('#decorThemes').innerHTML='<button data-decor-choice="cat"><i class="catPreview"></i><span><b>猫猫</b><small>奶油黄与猫猫涂鸦</small></span></button><button data-decor-choice="matcha"><i class="matchaPreview"></i><span><b>抹茶猫猫</b><small>抹茶绿与软绵猫猫</small></span></button><button data-decor-choice="foodcat"><i class="foodPreview"></i><span><b>美食猫猫</b><small>燕麦棕与职业猫猫</small></span></button><button data-decor-choice="animals"><i class="animalsPreview"></i><span><b>动物大联盟</b><small>温柔米色与动物朋友</small></span></button><button data-decor-choice="mono"><i class="monoPreview"></i><span><b>黑白动物</b><small>暖灰与黑白小动物</small></span></button><button data-decor-choice="colorfun"><i class="colorfunPreview"></i><span><b>彩色怪兽</b><small>明快色块与圆润朋友</small></span></button>';
  $$('[data-decor-choice]').forEach(b=>b.onclick=()=>{localStorage.setItem('gentle-decor',b.dataset.decorChoice);applyTheme()});
  $('#openThemes').onclick=()=>showPage('themesPage');$('#closeThemes').onclick=()=>showPage('settings');
  const profilePlaceholder=()=>`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" rx="36" fill="#dce9cf"/><circle cx="60" cy="52" r="28" fill="#fff8e8"/><path d="M34 37 42 18l16 17M86 37 78 18 62 35" fill="#fff8e8"/><circle cx="50" cy="52" r="3"/><circle cx="70" cy="52" r="3"/><path d="M55 63q5 6 10 0" fill="none" stroke="#59634a" stroke-width="3" stroke-linecap="round"/></svg>`)}`;
  function renderProfile(){const p=extra.profile;$('#profileName').value=p.name||'';$('#profileBio').value=p.bio||'';$('#profileAvatar').src=p.avatar||profilePlaceholder();$('#profileEditAvatar').src=$('#profileAvatar').src;$('#profileDisplayName').textContent=p.name||'轻轻生活家';const bio=$('#profileDisplayBio');bio.textContent=p.bio||'';bio.hidden=!p.bio?.trim()}
  $('#openProfile').onclick=()=>showPage('profilePage');$('#closeProfile').onclick=()=>{renderProfile();showPage('settings')};
  $('#profileName').onchange=e=>{extra.profile.name=e.target.value.trim();saveExtra();renderProfile();$('#profileSaved').textContent='已保存'};$('#profileBio').onchange=e=>{extra.profile.bio=e.target.value.trim();saveExtra();renderProfile();$('#profileSaved').textContent='已保存'};
  $('#avatarInput').onchange=e=>{const file=e.target.files[0];if(!file)return;const reader=new FileReader();reader.onload=()=>{const img=new Image();img.onload=()=>{const canvas=document.createElement('canvas');canvas.width=canvas.height=256;const c=canvas.getContext('2d'),side=Math.min(img.width,img.height),sx=(img.width-side)/2,sy=(img.height-side)/2;c.drawImage(img,sx,sy,side,side,0,0,256,256);extra.profile.avatar=canvas.toDataURL('image/jpeg',.78);saveExtra();renderProfile();$('#profileSaved').textContent='头像已保存'};img.src=reader.result};reader.readAsDataURL(file)};
  renderProfile();
  $('#dark').onclick=()=>{localStorage.setItem('gentle-dark',document.documentElement.dataset.dark==='true'?'0':'1');applyTheme()};
  const weekNames=['周日','周一','周二','周三','周四','周五','周六'];
  function showPage(id){$$('.page').forEach(p=>p.classList.toggle('active',p.id===id));window.scrollTo({top:0,behavior:'smooth'});setTimeout(randomizeCharacters,0)}
  const scheduleHTML=(x,del='')=>`<div class="scheduleItem"><b>${esc(x.name)}</b>${x.time?`<span>${icons.clock}${esc(x.time)}</span>`:''}${x.place?`<span>${icons.pin}${esc(x.place)}</span>`:''}${del}</div>`;
  const scheduleEditHTML=(x,i,j)=>`<div class="scheduleEditItem"><input class="scheduleEditName" data-se="${i},${j},name" value="${esc(x.name)}" aria-label="课程或活动名称"><label>${icons.clock}<input data-se="${i},${j},time" value="${esc(x.time||'')}" placeholder="时间"></label><label>${icons.pin}<input data-se="${i},${j},place" value="${esc(x.place||'')}" placeholder="地点"></label><button class="del" data-sdel="${i},${j}" aria-label="删除">${icons.trash}</button></div>`;
  function renderSchedule(){const items=(extra.schedule[parseDay(selected).getDay()]||[]).filter(item=>(!item.semesterStart||selected>=item.semesterStart)&&(!item.semesterEnd||selected<=item.semesterEnd));$('#todaySchedule').innerHTML=items.length?items.slice(0,3).map(x=>scheduleHTML(x)).join('')+(items.length>3?`<small class="moreSchedule">还有 ${items.length-3} 项</small>`:''):'<p class="empty">这一天还没有固定安排。</p>';$('#weekEditor').innerHTML=weekNames.map((n,i)=>`<article class="card dayEdit"><h2>${n}</h2><div class="scheduleFields"><input data-sname="${i}" placeholder="课程或活动名称"><input data-stime="${i}" placeholder="时间，例如 10:00–11:30"><input data-splace="${i}" placeholder="地点"><button data-sadd="${i}">＋ 添加</button></div><div>${(extra.schedule[i]||[]).map((x,j)=>scheduleEditHTML(x,i,j)).join('')}</div></article>`).join('');$$('[data-sadd]').forEach(b=>b.onclick=()=>{const i=+b.dataset.sadd,name=$(`[data-sname="${i}"]`).value.trim(),time=$(`[data-stime="${i}"]`).value.trim(),place=$(`[data-splace="${i}"]`).value.trim();if(name){extra.schedule[i].push({name,time,place});renderSchedule()}});$$('[data-se]').forEach(input=>input.oninput=()=>{const [i,j,field]=input.dataset.se.split(',');extra.schedule[+i][+j][field]=input.value});$$('[data-sdel]').forEach(b=>b.onclick=()=>{const [i,j]=b.dataset.sdel.split(',').map(Number);extra.schedule[i].splice(j,1);renderSchedule()})}
  let scheduleSnapshot=null;
  $('.hero>div:first-child').append($('.schedulePreview'));$('#openSchedule').textContent='编辑每周安排';$('#openSchedule').onclick=()=>{scheduleSnapshot=JSON.stringify(extra.schedule);renderSchedule();showPage('schedule')};$('#cancelSchedule').onclick=()=>{if(scheduleSnapshot)extra.schedule=JSON.parse(scheduleSnapshot);scheduleSnapshot=null;renderSchedule();showPage('home')};$('#saveSchedule').onclick=()=>{saveExtra();scheduleSnapshot=null;renderSchedule();showPage('home')};
  function render(){renderTop();renderCalendar();renderTodos();renderCarry();renderChecks();renderAssets();renderExpenses();renderSchedule();renderTools();bindAddTags();setTimeout(randomizeCharacters,0)}
  const unionBy=(a=[],b=[])=>{const out=[],seen=new Map();[...a,...b].forEach(x=>{const k=x?.id||x?.name||JSON.stringify(x);if(seen.has(k))out[seen.get(k)]=x;else{seen.set(k,out.length);out.push(x)}});return out};
  function mergeCloud(local,remote){
    const mergedStore={...(local.store||{})};Object.entries(remote.store||{}).forEach(([date,rday])=>{const lday=mergedStore[date]||defaults();mergedStore[date]={...lday,...rday,todos:unionBy(lday.todos,rday.todos),carry:unionBy(lday.carry,rday.carry),checks:unionBy(lday.checks,rday.checks),foods:unionBy(lday.foods,rday.foods),assets:unionBy(lday.assets,rday.assets),expenses:unionBy(lday.expenses,rday.expenses)}});
    const le=local.extra||{},re=remote.extra||{},mergedExtra={...le,...re};
    ['checkTemplates','assetDefs','carryDefaults','whereItems','lastTimes','debts','debtProjects','pantry'].forEach(name=>{mergedExtra[name]=unionBy(le[name],re[name])});
    const localChecks = new Map((le.checkTemplates||[]).map(item=>[item.id,item]));
    mergedExtra.checkTemplates = mergedExtra.checkTemplates.map(item=>{
      const current = localChecks.get(item.id);
      return (current?.assistantUpdatedAt || 0) > (item.assistantUpdatedAt || 0) ? current : item;
    });
    mergedExtra.pantry=(mergedExtra.pantry||[]).filter((x,i,a)=>a.findIndex(v=>v.name?.trim().toLocaleLowerCase()===x.name?.trim().toLocaleLowerCase())===i);
    return normalizeAssets(mergedStore,mergedExtra);
  }
  async function pushSync(){
    if(!syncReady||syncing||!syncDirty)return;syncing=true;const status=$('#syncStatus');if(status)status.textContent='正在同步…';const payload=JSON.stringify({store,extra});
    try{const r=await fetch('/api/state',{method:'PUT',headers:{'Content-Type':'application/json'},body:payload});if(r.status===401){syncReady=false;if($('#syncSignIn'))$('#syncSignIn').hidden=false;if($('#syncEnabled'))$('#syncEnabled').hidden=true;throw new Error('sign_in_required')}if(!r.ok)throw new Error('save_failed');if(payload===JSON.stringify({store,extra}))syncDirty=false;localStorage.setItem('gentle-cloud-linked','1');if(status)status.textContent='已同步到手机和电脑'}catch(e){if(status)status.textContent=e.message==='sign_in_required'?'请先登录，才能跨设备同步':'暂时未同步，记录仍保存在本机'}finally{syncing=false;if(syncDirty&&syncReady)setTimeout(pushSync,3000)}
  }
  async function initSync(){
    if(syncPulling)return;syncPulling=true;
    const status=$('#syncStatus');
    try{const r=await fetch('/api/state',{cache:'no-store'});if(r.status===401){syncReady=false;if($('#syncSignIn'))$('#syncSignIn').hidden=false;if($('#syncEnabled'))$('#syncEnabled').hidden=true;if(status)status.textContent='未登录，数据只保存在这台设备';return}if(!r.ok)throw new Error('network');const remote=await r.json(),local={store,extra},linked=localStorage.getItem('gentle-cloud-linked')==='1',merged=remote.exists?(linked&&!syncDirty?normalizeAssets(remote.store,remote.extra):mergeCloud(local,remote)):normalizeAssets(local.store,local.extra);Object.keys(store).forEach(k=>delete store[k]);Object.assign(store,merged.store);Object.entries(merged.extra).forEach(([k,v])=>{if(Array.isArray(extra[k])&&Array.isArray(v))extra[k].splice(0,extra[k].length,...v);else extra[k]=v});localStorage.setItem('gentle-static',JSON.stringify(store));localStorage.setItem('gentle-extra',JSON.stringify(extra));syncReady=true;if($('#syncSignIn'))$('#syncSignIn').hidden=true;if($('#syncEnabled'))$('#syncEnabled').hidden=false;renderProfile();render();if(!remote.exists||!linked||syncDirty){syncDirty=true;await pushSync()}else if(status)status.textContent='已同步到手机和电脑'}catch{if(status)status.textContent='暂时未同步，记录仍保存在本机'}finally{syncPulling=false}
  }
  const languageText={
    '查看资产和消费记录。':['查看資產和消費記錄。','View asset and expense records.'],'购物清单、物品位置和日常提醒。':['購物清單、物品位置和日常提醒。','Shopping list, item locations, and daily reminders.'],'开始日期':['開始日期','Start date'],
    '主页':['主頁','Home'],'记录':['記錄','Records'],'工具':['工具','Tools'],'设置':['設定','Settings'],'夜间':['夜間','Dark'],'日间':['日間','Light'],
    '我的一天':['我的一天','My day'],'重要的事情都在这里，一次完成就好。':['重要的事情都在這裡，一次完成就好。','Everything important is here. One step at a time.'],
    '生成当日报告':['生成當日報告','View daily report'],'收起日历':['收起日曆','Collapse calendar'],'展开日历':['展開日曆','Expand calendar'],
    '每周安排':['每週安排','Weekly schedule'],'编辑每周安排':['編輯每週安排','Edit schedule'],'特定日期待办':['特定日期待辦','Dated tasks'],'编辑标签':['編輯標籤','Edit labels'],
    '出门检查 · 今天带了什么':['出門檢查 · 今天帶了什麼','Before leaving · What to bring'],'今天要带什么':['今天要帶什麼','What to bring'],'添加今天要带的物品':['添加今天要帶的物品','Add an item to bring'],'以后出门也带上':['以後出門也帶上','Bring this next time too'],'添加':['添加','Add'],'放在哪里':['放在哪裡','Where is it?'],
    '待确认列表':['待確認列表','Confirmation list'],'编辑待确认':['編輯待確認','Edit confirmations'],'饮食与饮水':['飲食與飲水','Food & drinks'],'编辑餐次':['編輯餐次','Edit meals'],
    '记录':['記錄','Records'],'饮食':['飲食','Food'],'资产':['資產','Assets'],'记账':['記帳','Expenses'],'饮食记录':['飲食記錄','Food log'],'资产记录':['資產記錄','Asset log'],'添加资产':['添加資產','Add asset'],'查看全部走势':['查看全部走勢','Compare trends'],'近一周':['近一週','Past week'],'近一个月':['近一個月','Past month'],'日期':['日期','Date'],'金额':['金額','Value'],'涨跌':['漲跌','Change'],'资产走势':['資產走勢','Asset trend'],
    '轻松小工具':['輕鬆小工具','Little tools'],'切换工具':['切換工具','Switch tool'],'今天做什么饭？':['今天做什麼飯？','What should I cook today?'],'食材':['食材','Ingredients'],'调料':['調料','Seasonings'],'今日食谱':['今日食譜','Today’s menu'],'换一组今日食谱':['換一組今日食譜','New menu'],
    '设置':['設定','Settings'],'把界面调成你看着最舒服的样子。':['把介面調成你看著最舒服的樣子。','Make the interface feel comfortable for you.'],'编辑资料':['編輯資料','Edit profile'],'界面主题':['介面主題','Appearance'],'更换主题和配色':['更換主題和配色','Change theme & colors'],'装饰主题与简约配色':['裝飾主題與簡約配色','Decorative themes and colors'],
    '界面语言':['介面語言','Language'],'切换后立即生效':['切換後立即生效','Changes immediately'],'跨设备同步':['跨裝置同步','Sync across devices'],'登录以同步':['登入以同步','Sign in to sync'],'已连接':['已連線','Connected'],
    '返回':['返回','Back'],'保存':['儲存','Save'],'取消':['取消','Cancel'],'确定':['確定','Confirm'],'完成':['完成','Done'],'删除':['刪除','Delete'],'编辑':['編輯','Edit'],'添加一项':['添加一項','Add item'],'添加餐次':['添加餐次','Add meal'],
    '重要确认':['重要確認','Important confirmation'],'还没确认':['還沒確認','Not yet'],'确定完成':['確定完成','Confirm done'],'回到今天':['回到今天','Back to today'],
    '简体中文':['簡體中文','Simplified Chinese'],'繁體中文':['繁體中文','Traditional Chinese'],'English':['英文','English'],
    'MY DAY':['我的一天','MY DAY'],'RECORDS':['記錄','RECORDS'],'TOOLS':['工具','TOOLS'],'SETTINGS':['設定','SETTINGS'],'WEEKLY PLAN':['每週計畫','WEEKLY PLAN'],'APPEARANCE':['外觀','APPEARANCE'],
    '我的记录':['我的記錄','My records'],'饮食、资产和消费，分类收在一起。':['飲食、資產和消費，分類收在一起。','Food, assets and spending, all organized.'],'轻轻过一天':['輕輕過一天','Easy Everyday'],
    '今天':['今天','Today'],'历史归档':['歷史封存','Past day'],'未来安排':['未來安排','Upcoming'],'这一天还没有固定安排。':['這一天還沒有固定安排。','No fixed schedule for this day.'],'这一天还没有特定待办。':['這一天還沒有特定待辦。','No dated tasks for this day.'],
    '作业':['作業','Homework'],'商务':['商務','Business'],'日常':['日常','Daily'],'预约':['預約','Appointment'],'其他':['其他','Other'],
    '早餐':['早餐','Breakfast'],'午餐':['午餐','Lunch'],'晚餐':['晚餐','Dinner'],'加餐 / 饮水':['加餐 / 飲水','Snacks / drinks'],'主食':['主食','Staples'],'肉蛋':['肉蛋','Meat & eggs'],'蔬菜':['蔬菜','Vegetables'],'水果':['水果','Fruit'],'饮料':['飲料','Drinks'],'零食':['零食','Snacks'],
    '饮食、资产和消费，分类收在一起。':['飲食、資產和消費，分類收在一起。','Food, assets and spending, all organized.'],'还没有记录':['還沒有記錄','No entries yet'],'还没有餐次。':['還沒有餐次。','No meals yet.'],'还没有餐次，点击“编辑餐次”添加。':['還沒有餐次，點擊「編輯餐次」添加。','No meals yet. Select “Edit meals” to add one.'],
    '月度记账':['月度記帳','Monthly expenses'],'本月支出':['本月支出','This month’s spending'],'查看往月账单':['查看過往月帳單','Past bills'],'月度账单':['月度帳單','Monthly bills'],'按月份查看，或筛选最近的记录。':['按月份查看，或篩選最近的記錄。','Browse by month or filter recent entries.'],'月份':['月份','Month'],'范围':['範圍','Range'],'所选月份':['所選月份','Selected month'],'近三个月':['近三個月','Past 3 months'],'近半年':['近半年','Past 6 months'],'近一年':['近一年','Past year'],'全部':['全部','All'],'商户':['商戶','Merchant'],'商户名称':['商戶名稱','Merchant name'],'备注':['備註','Note'],'最低金额':['最低金額','Minimum amount'],'最高金额':['最高金額','Maximum amount'],'不区分大小写':['不區分大小寫','Case-insensitive'],'记一笔':['記一筆','Add expense'],
    '实用清单和轻松选择，都收在这里。':['實用清單和輕鬆選擇，都收在這裡。','Useful lists and easy choices, all in one place.'],'吃什么呢':['吃什麼呢','What should I eat?'],'帮我选择':['幫我選擇','Choose for me'],'这次就选':['這次就選','Your pick'],'等待选择':['等待選擇','Waiting for a choice'],'购物清单':['購物清單','Shopping list'],'东西在哪':['東西在哪','Where are my things?'],'长期位置记录':['長期位置記錄','Saved locations'],'搜索物品…':['搜尋物品…','Search items…'],'物品名称':['物品名稱','Item name'],'上次是什么时候？':['上次是什麼時候？','When was the last time?'],'只记录，不催促':['只記錄，不催促','Track it without pressure'],'记录一件事情':['記錄一件事情','Add an activity'],'人情账':['人情帳','Personal debts'],'我欠朋友':['我欠朋友','I owe friends'],'朋友欠我':['朋友欠我','Friends owe me'],'今天别忘了':['今天別忘了','Don’t forget today'],'今天的小便签':['今天的小便箋','Today’s note'],'有内容时，页面右下方会出现可展开的小便签。':['有內容時，頁面右下方會出現可展開的小便箋。','When it has content, an expandable note appears at the bottom right.'],'编辑便签':['編輯便箋','Edit note'],
    '用户头像':['使用者頭像','User avatar'],'预览头像':['預覽頭像','Avatar preview'],'更换头像':['更換頭像','Change avatar'],'用户名':['使用者名稱','Username'],'个性签名':['個人簡介','Bio'],'资料会自动保存':['資料會自動儲存','Changes save automatically'],'选择装饰主题，或只使用一种简约配色。':['選擇裝飾主題，或只使用一種簡約配色。','Choose a decorative theme or a simple color palette.'],'装饰主题':['裝飾主題','Decorative themes'],'选择后自动取消纯色':['選擇後自動取消純色','Selecting one turns off simple colors'],'简约配色':['簡約配色','Simple colors'],'选择后自动关闭装饰主题':['選擇後自動關閉裝飾主題','Selecting one turns off decorative themes'],
    '编辑安排 →':['編輯安排 →','Edit schedule →'],'保存安排':['儲存安排','Save schedule'],'位置每天清空':['位置每天清空','Locations reset daily'],'今天还没有要带的物品。':['今天還沒有要帶的物品。','No items to bring today.'],'今天不带':['今天不帶','Not today'],'取消常带':['取消常帶','Remove recurring'],'设为常带':['設為常帶','Bring every time'],'轻松打卡':['輕鬆打卡','Easy check-in'],'点一下就好':['點一下就好','One tap is enough'],'确认后才会完成':['確認後才會完成','Requires confirmation'],'这一天没有待确认事项':['這一天沒有待確認事項','No confirmations for this day'],'还没有待确认事项。':['還沒有待確認事項。','No confirmation items yet.'],'新的待确认事项':['新的待確認事項','New confirmation item'],'待确认名称':['待確認名稱','Confirmation name'],'确认类型':['確認類型','Confirmation type'],'生效时间':['生效時間','Active schedule'],'仅今天':['僅今天','Today only'],'每天':['每天','Every day'],'自定义':['自訂','Custom'],'尚未选择':['尚未選擇','Not selected'],
    '添加确认照片':['添加確認照片','Add confirmation photo'],'拍摄照片':['拍攝照片','Take photo'],'上传照片':['上傳照片','Upload photo'],'重新拍摄或上传':['重新拍攝或上傳','Retake or upload'],'照片':['照片','Photo'],'拍摄 / 上传':['拍攝 / 上傳','Take / upload'],'查看照片':['查看照片','View photo'],
    '暖灰':['暖灰','Warm gray'],'雾霭':['霧靄','Mist'],'墨绿':['墨綠','Forest'],'黑白':['黑白','Monochrome'],'怪兽':['怪獸','Monsters'],'彩色':['彩色','Colorful'],'简单':['簡單','Simple'],'明快':['明快','Bright'],'柔和':['柔和','Soft'],
    '轻轻生活家':['輕輕生活家','Gentle planner'],'认真生活，也允许自己慢一点。':['認真生活，也允許自己慢一點。','Live with care, and allow yourself to slow down.']
    ,'＋ 添加':['＋ 添加','＋ Add'],'＋ 记一笔':['＋ 記一筆','＋ Add expense'],'← 返回':['← 返回','← Back'],'自动保存':['自動儲存','Auto-saved'],'✦ 帮我选择':['✦ 幫我選擇','✦ Choose for me'],
    '带好钥匙和手机':['帶好鑰匙和手機','Bring keys and phone'],'带一杯水':['帶一杯水','Bring water'],'确认门已锁好':['確認門已鎖好','Confirm the door is locked'],'确认电源已关闭':['確認電源已關閉','Confirm power is off'],
    '课程、固定会议和活动都可以记录在这里。':['課程、固定會議和活動都可以記錄在這裡。','Add classes, recurring meetings and activities here.'],'周日':['週日','Sunday'],'周一':['週一','Monday'],'周二':['週二','Tuesday'],'周三':['週三','Wednesday'],'周四':['週四','Thursday'],'周五':['週五','Friday'],'周六':['週六','Saturday'],
    '还没有资产项目，点击右上角新增。':['還沒有資產項目，點擊右上角新增。','No assets yet. Use Add asset to create one.'],'本月还没有消费记录。':['本月還沒有消費記錄。','No expenses this month.'],'麻辣烫':['麻辣燙','Malatang'],'寿司':['壽司','Sushi'],'越南粉':['越南粉','Vietnamese noodles'],'三明治':['三明治','Sandwich'],
    '还没有食材':['還沒有食材','No ingredients yet'],'编辑食材':['編輯食材','Edit ingredients'],'还没有食材。':['還沒有食材。','No ingredients yet.'],'还没有调料':['還沒有調料','No seasonings yet'],'编辑调料':['編輯調料','Edit seasonings'],'还没有调料。':['還沒有調料。','No seasonings yet.'],'添加食材后，这里会按早餐、午餐和晚餐生成今日食谱。':['添加食材後，這裡會按早餐、午餐和晚餐生成今日食譜。','Add ingredients to generate a breakfast, lunch and dinner menu.'],
    '还没有位置记录。':['還沒有位置記錄。','No saved locations yet.'],'还没有记录过。':['還沒有記錄過。','No history yet.'],'还没有项目，点击“添加”开始。':['還沒有項目，點擊「添加」開始。','No projects yet. Select Add to begin.'],
    '猫猫':['貓貓','Cats'],'奶油黄与猫猫涂鸦':['奶油黃與貓貓塗鴉','Cream cat doodles'],'抹茶猫猫':['抹茶貓貓','Matcha cats'],'抹茶绿与软绵猫猫':['抹茶綠與軟綿貓貓','Soft cats in matcha green'],'美食猫猫':['美食貓貓','Foodie cats'],'燕麦棕与职业猫猫':['燕麥棕與職業貓貓','Working cats in oat brown'],'动物大联盟':['動物大聯盟','Animal friends'],'温柔米色与动物朋友':['溫柔米色與動物朋友','Animal friends in soft beige'],'黑白动物':['黑白動物','Black-and-white animals'],'暖灰与黑白小动物':['暖灰與黑白小動物','Little animals in warm gray'],'彩色怪兽':['彩色怪獸','Colorful monsters'],'明快色块与圆润朋友':['明快色塊與圓潤朋友','Bright shapes and round friends'],'薄荷绿':['薄荷綠','Mint green'],'雾霭蓝':['霧靄藍','Misty blue'],'芋泥紫':['芋泥紫','Taro purple'],'莓果粉':['莓果粉','Berry pink'],'墨绿色':['墨綠色','Deep green'],
    '日常事项完成度':['日常事項完成度','Daily completion'],'待办完成':['待辦完成','Tasks completed'],'当日支出':['當日支出','Daily spending'],'可设置仅当天、每天，或自定义每周生效日期。':['可設定僅當天、每天，或自訂每週生效日期。','Set items for today only, every day, or selected weekdays.'],'编辑每日餐次':['編輯每日餐次','Edit daily meals'],'餐次名称和数量可自由调整；删除餐次不会删除过去的饮食记录。':['餐次名稱和數量可自由調整；刪除餐次不會刪除過去的飲食記錄。','Rename, add or remove meals. Past food entries stay unchanged.'],'实用型小工具':['實用型小工具','Practical tools'],'运气型小工具':['運氣型小工具','Chance tools'],'为这一次确认留下照片记录。':['為這一次確認留下照片記錄。','Save a photo for this confirmation.'],'确认照片':['確認照片','Confirmation photo'],'添加标签':['添加標籤','Add label'],'新标签会自动获得柔和颜色；删除已使用的标签时，旧记录会保留原名称和颜色。':['新標籤會自動獲得柔和顏色；刪除已使用的標籤時，舊記錄會保留原名稱和顏色。','New labels receive a soft color. Existing records keep deleted label names and colors.'],'多久后提醒':['多久後提醒','Remind me after']
  };
  const languagePlaceholders={
    '添加今天要带的物品':['添加今天要帶的物品','Add an item to bring'],'放在哪里':['放在哪裡','Where is it?'],'食物或饮品':['食物或飲品','Food or drink'],
    '输入食材，用逗号或顿号分隔':['輸入食材，用逗號或頓號分隔','Enter ingredients, separated by commas'],'输入调料，用逗号或顿号分隔':['輸入調料，用逗號或頓號分隔','Enter seasonings, separated by commas'],
    '写下一件需要记得的事…':['寫下一件需要記得的事…','Write something to remember…'],'用户名':['使用者名稱','Username'],'写一句个性签名…':['寫一句個人簡介…','Write a short bio…']
  };
  const originalText=new WeakMap(),originalPlaceholder=new WeakMap(),originalValue=new WeakMap(),originalAttributes=new WeakMap();
  const sourceLanguageText={
    'MY DAY':['我的一天','我的一天','MY DAY'],'RECORDS':['记录','記錄','RECORDS'],'TOOLS':['工具','工具','TOOLS'],'SETTINGS':['设置','設定','SETTINGS'],'WEEKLY PLAN':['每周计划','每週計畫','WEEKLY PLAN'],'APPEARANCE':['外观','外觀','APPEARANCE'],
    'English':['英文','英文','English'],'繁體中文':['繁体中文','繁體中文','Traditional Chinese']
  };
  const savedTranslations=(()=>{try{return JSON.parse(localStorage.getItem('gentle-translations'))||{}}catch{return {}}})(),translationPending=new Set();
  const hasCjk=value=>/[\u3400-\u9fff]/.test(value),hasWords=value=>/[A-Za-z]{2,}/.test(value);
  function patternTranslation(source,lang){
    if(source.includes('\n')){const lines=source.split('\n'),translated=lines.map(line=>translateValue(line,lang));if(translated.every(line=>line!==(lang==='en'?'Translating…':'翻译中…')))return translated.join('\n')}
    if(lang==='en'){
      let m=source.match(/^(\d{4})年\s*(\d{1,2})月(?:\s*(\d{1,2})日)?$/);if(m)return new Date(+m[1],+m[2]-1,+(m[3]||1)).toLocaleDateString('en-CA',m[3]?{year:'numeric',month:'long',day:'numeric'}:{year:'numeric',month:'long'});
      m=source.match(/^星期([日一二三四五六])$/);if(m)return ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']['日一二三四五六'.indexOf(m[1])];
      m=source.match(/^今日确认 (\d+)\/(\d+) · (\d+)%$/);if(m)return `Confirmed today ${m[1]}/${m[2]} · ${m[3]}%`;
      m=source.match(/^(\d{4}-\d{2}) · 共 (\d+) 笔$/);if(m)return `${m[1]} · ${m[2]} entries`;
      m=source.match(/^(\d{4}-\d{2}-\d{2}) · 每日刷新$/);if(m)return `${m[1]} · Refreshes daily`;
      m=source.match(/^(.+) · 从 (\d{4}-\d{2}-\d{2}) 开始$/);if(m)return `${translateValue(m[1],'en')} · Starts ${m[2]}`;
      if('日一二三四五六'.includes(source)&&source.length===1)return ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']['日一二三四五六'.indexOf(source)];
    }
    return null;
  }
  function requestTranslation(source,lang){const cacheKey=`${lang}\n${source}`;if(savedTranslations[cacheKey]||translationPending.has(cacheKey))return;translationPending.add(cacheKey);fetch(`/api/translate?target=${encodeURIComponent(lang)}&text=${encodeURIComponent(source)}`,{cache:'force-cache'}).then(r=>r.ok?r.json():Promise.reject()).then(data=>{if(data.translation){savedTranslations[cacheKey]=data.translation;localStorage.setItem('gentle-translations',JSON.stringify(savedTranslations));applyLanguage()}}).catch(()=>{}).finally(()=>translationPending.delete(cacheKey))}
  const translateValue=(source,lang)=>{const sourceMapped=sourceLanguageText[source];if(sourceMapped)return sourceMapped[lang==='zh-CN'?0:lang==='zh-TW'?1:2];const mapped=languageText[source];if(mapped)return lang==='zh-CN'?source:mapped[lang==='zh-TW'?0:1];const patterned=patternTranslation(source,lang);if(patterned)return patterned;if(lang==='zh-TW')return source.replaceAll('轻','輕').replaceAll('设','設').replaceAll('录','錄').replaceAll('签','籤').replaceAll('个','個').replaceAll('这','這').replaceAll('里','裡').replaceAll('后','後').replaceAll('开','開').replaceAll('关','關').replaceAll('删','刪').replaceAll('页','頁').replaceAll('云','雲').replaceAll('连','連').replaceAll('备','備').replaceAll('确','確').replaceAll('认','認').replaceAll('项','項').replaceAll('笔','筆').replaceAll('饭','飯').replaceAll('么','麼');const needsRemote=lang==='en'?hasCjk(source):(lang==='zh-CN'&&hasWords(source));if(!needsRemote)return source;const cacheKey=`${lang}\n${source}`;if(savedTranslations[cacheKey])return savedTranslations[cacheKey];requestTranslation(source,lang);return lang==='en'?'Translating…':'翻译中…'};
  let interfaceLanguage = 'en';
  function applyLanguage(){const lang=interfaceLanguage;document.documentElement.lang=lang;$$('[data-language]').forEach(b=>b.classList.toggle('active',b.dataset.language===lang));const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let node;while(node=walker.nextNode()){if(!node.parentElement||node.parentElement.closest('[data-ee-assistant-ui], [translate="no"]')||['SCRIPT','STYLE'].includes(node.parentElement.tagName))continue;if(!originalText.has(node))originalText.set(node,node.nodeValue);const raw=originalText.get(node),trim=raw.trim();if(!trim)continue;const next=raw.replace(trim,translateValue(trim,lang));if(node.nodeValue!==next)node.nodeValue=next}$$('input[placeholder],textarea[placeholder]').forEach(el=>{if(el.closest('[data-ee-assistant-ui]'))return;if(!originalPlaceholder.has(el))originalPlaceholder.set(el,el.placeholder);const source=originalPlaceholder.get(el),mapped=languagePlaceholders[source],next=lang==='zh-CN'?source:(mapped?mapped[lang==='zh-TW'?0:1]:translateValue(source,lang));if(el.placeholder!==next)el.placeholder=next});$$('[aria-label],[title],[alt]').forEach(el=>{if(el.closest('[data-ee-assistant-ui]'))return;let saved=originalAttributes.get(el);if(!saved){saved={};for(const name of ['aria-label','title','alt'])if(el.hasAttribute(name))saved[name]=el.getAttribute(name);originalAttributes.set(el,saved)}for(const [name,source] of Object.entries(saved))el.setAttribute(name,translateValue(source,lang))});$$('input:not([type="date"]):not([type="month"]):not([type="number"]):not([type="file"]),textarea').forEach(el=>{if(el.closest('[data-ee-assistant-ui]'))return;if(!originalValue.has(el))originalValue.set(el,el.value);if(document.activeElement!==el){const source=originalValue.get(el);if(source&&((lang==='en'&&hasCjk(source))||(lang!=='en'&&hasWords(source))))el.value=translateValue(source,lang)}})}
  document.addEventListener('input',event=>{if(event.target.matches?.('input,textarea')&&event.isTrusted)originalValue.set(event.target,event.target.value)},true);
  function setInterfaceLanguage(lang){
    if (!['zh-CN','zh-TW','en'].includes(lang)) return false;
    interfaceLanguage = lang;
    applyLanguage();
    return true;
  }
  $$('[data-language]').forEach(b=>b.onclick=()=>setInterfaceLanguage(b.dataset.language));let languageQueued=false;new MutationObserver(()=>{if(languageQueued)return;languageQueued=true;queueMicrotask(()=>{languageQueued=false;applyLanguage()})}).observe(document.body,{childList:true,subtree:true,characterData:true});applyLanguage();
  document.addEventListener('click',e=>{const button=e.target.closest('[data-edit-exp]');if(!button)return;e.preventDefault();e.stopImmediatePropagation();const row=button.closest('.expenseRow'),view=row.querySelector('.expenseView'),edit=row.querySelector('.inlineEdit');if(!edit)return;view.hidden=true;edit.hidden=false;edit.classList.add('recordEditPopup');const labels=['金额','商户','备注','标签'];[...edit.querySelectorAll('input,select')].forEach((field,i)=>{if(field.parentElement?.classList.contains('recordEditField'))return;const wrap=document.createElement('label');wrap.className='recordEditField';wrap.append(document.createTextNode(labels[i]||'内容'));field.before(wrap);wrap.append(field)})},true);
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&syncReady&&!syncing&&!syncPulling)initSync()});
  applyTheme();render();initSync();
})();
