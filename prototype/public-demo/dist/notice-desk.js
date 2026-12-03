(function (root) {
  'use strict';
  const KEY = 'dps-simulation-notices-v1';
  const STAFF = new Set(['staff-office', 'principal-cedar']);
  const CEDAR = new Set(['staff-office', 'principal-cedar', 'teacher-a', 'student-a', 'student-b', 'guardian-a']);
  function createStore(storage) {
    const memory = [];
    let volatile = false;
    const read = () => {
      if (volatile || !storage) return memory;
      try {
        const rows = JSON.parse(storage.getItem(KEY) || '[]');
        return Array.isArray(rows) ? rows.filter(row => row && typeof row.id === 'string' &&
          typeof row.title === 'string' && typeof row.body === 'string' && typeof row.updated === 'string' && Number.isFinite(Date.parse(row.updated)) &&
          ['draft','published','retired'].includes(row.status) && ['staff','community'].includes(row.audience)) : [];
      } catch { return memory; }
    };
    function write(rows) {
      memory.splice(0, memory.length, ...rows);
      try { if (storage && !volatile) storage.setItem(KEY, JSON.stringify(rows)); }
      catch { volatile = true; }
    }
    function change(persona, action, input = {}) {
      if (!STAFF.has(persona)) throw new Error('Choose a fictional Cedar office or principal profile to edit.');
      const rows = read().slice();
      const prior = rows.find(row => row.id === input.id);
      if (action === 'save' || action === 'correct') {
        const title = String(input.title ?? '').trim(), body = String(input.body ?? '').trim();
        if (!title || !body || title.length > 100 || body.length > 600) throw new Error('Enter a title (up to 100 characters) and a message (up to 600).');
        if (!['staff','community'].includes(input.audience)) throw new Error('Choose a fictional audience.');
        if (action === 'save' && input.id && prior?.status !== 'draft') throw new Error('Only drafts can be edited.');
        if (action === 'correct' && prior?.status !== 'published') throw new Error('Only published notices can be corrected.');
        if (!prior && rows.length >= 100) throw new Error('This browser has reached the demo limit of 100 notices.');
        const row = { id: prior?.id ?? (root.crypto?.randomUUID?.() ?? String(Date.now()) + '-' + Math.random().toString(36).slice(2)), title, body,
          audience: input.audience, status: action === 'correct' ? 'published' : 'draft', updated: new Date().toISOString() };
        if (prior) rows.splice(rows.indexOf(prior), 1);
        rows.unshift(row);
        write(rows);
        return row;
      }
      const transitions = {publish: ['draft','published'], retire: ['published','retired']};
      const target = Object.hasOwn(transitions, action) ? transitions[action] : null;
      if (!target || !prior || prior.status !== target[0]) throw new Error('That notice cannot change status.');
      rows[rows.indexOf(prior)] = {...prior, status: target[1], updated: new Date().toISOString()};
      write(rows);
    }
    const staffList = persona => STAFF.has(persona) ? read().map(row => ({...row})) : [];
    const noticesFor = persona => !CEDAR.has(persona) ? [] : read()
      .filter(row => row.status === 'published' && (row.audience === 'community' || STAFF.has(persona) || persona === 'teacher-a'))
      .sort((a,b) => b.updated.localeCompare(a.updated))
      .map(row => ({title:row.title, body:row.body, category:'Notices', time:'Published in this browser', source:'Fictional Cedar Notice Desk', updated:row.updated}));
    return {change, staffList, noticesFor};
  }
  let storage;
  try { storage = root.localStorage; } catch {}
  const store = createStore(storage);
  function mount(container, {getPersona, onChange} = {}) {
    let active = true, feedback = '', editing = null;
    const doc = container.ownerDocument;
    const persona = () => getPersona?.();
    function element(tag, text, cls) {
      const el = doc.createElement(tag);
      if (text) el.textContent = text;
      if (cls) el.className = cls;
      return el;
    }
    function button(label, fn, type = 'button') {
      const b = element('button', label, 'notice-button');
      b.type = type;
      if (fn) b.addEventListener('click', fn);
      return b;
    }
    function mutate(action, input, message) {
      try { store.change(persona(), action, input); }
      catch (e) {
        const status = container.querySelector('.notice-feedback');
        if (status) status.textContent = e.message;
        return;
      }
      editing = null;
      feedback = message;
      onChange?.();
      render();
      container.querySelector('.notice-feedback')?.focus();
    }
    function render(focusEditor = false) {
      if (!active) return;
      container.replaceChildren();
      if (!STAFF.has(persona())) { editing = null; return; }
      const desk = element('section', '', 'notice-desk');
      desk.append(element('h3','Cedar Notice Desk'),
        element('p','Simulation only. Changes stay in this browser and do not reach any school service. Use fictional information only.','notice-disclaimer'));
      const status = element('p', feedback, 'notice-feedback');
      status.setAttribute('role','status');
      status.tabIndex = -1;
      desk.append(status);
      const rows = store.staffList(persona()), draft = rows.find(r => r.id === editing && r.status !== 'retired');
      const correcting = draft?.status === 'published';
      const form = element('form', '', 'notice-form');
      form.append(element('h4', correcting ? 'Correct published notice' : draft ? 'Edit draft' : 'Create a draft'));
      const title = element('input');
      title.type = 'text'; title.maxLength = 100; title.required = true;
      title.value = draft?.title ?? '';
      title.placeholder = 'e.g. Fictional Cedar Reading Day';
      const body = element('textarea');
      body.rows = 3; body.maxLength = 600; body.required = true;
      body.value = draft?.body ?? '';
      body.placeholder = 'e.g. Bring a favourite book to the fictional library.';
      const select = element('select');
      for (const [value, label] of [['staff','Cedar staff only'],['community','Cedar signed-in fictional community']]) {
        const option = element('option', label); option.value = value; select.append(option);
      }
      select.value = draft?.audience ?? 'staff';
      for (const [label, field] of [['Title',title],['Message',body],['Audience',select]]) {
        const wrapper = element('label');
        wrapper.append(element('span',label),field);
        form.append(wrapper);
      }
      const actions = element('div','','notice-actions');
      actions.append(button(correcting ? 'Save correction in demo' : 'Save draft', null, 'submit'));
      if (draft) actions.append(button('Cancel edit', () => { editing = null; render(true); }));
      form.append(actions);
      form.addEventListener('submit', e => {
        e.preventDefault();
        mutate(correcting ? 'correct' : 'save', {id:draft?.id,title:title.value,body:body.value,audience:select.value}, correcting ? 'Correction published in this browser.' : 'Draft saved in this browser.');
      });
      desk.append(form, element('h4','Your notices'));
      const list = element('div','','notice-list');
      if (!rows.length) list.append(element('p','No notices yet. Create a draft to try the workflow.'));
      for (const row of rows) {
        const card = element('article','','notice-card');
        const state = element('span',row.status[0].toUpperCase()+row.status.slice(1),'notice-state');
        state.dataset.status = row.status;
        card.append(element('h5',row.title), state, element('p',row.body),
          element('p',row.audience === 'staff' ? 'Cedar staff only' : 'Cedar signed-in fictional community'));
        const controls = element('div','','notice-actions');
        if (row.status === 'draft') controls.append(
          button('Edit draft', () => { editing = row.id; render(true); }),
          button('Publish in demo', () => mutate('publish',{id:row.id}, 'Notice published in this browser.')));
        if (row.status === 'published') controls.append(button('Correct notice', () => { editing = row.id; render(true); }), button('Retire notice', () => mutate('retire',{id:row.id}, 'Notice retired in this browser.')));
        if (controls.children.length) card.append(controls);
        list.append(card);
      }
      desk.append(list);
      container.append(desk);
      if (focusEditor) title.focus();
    }
    render();
    return {refresh:render, unmount() { active = false; container.replaceChildren(); }};
  }
  const api = {mount, noticesFor:store.noticesFor};
  root.dpsNoticeDesk = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = {createStore,...api};
})(globalThis);
