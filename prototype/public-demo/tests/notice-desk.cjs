const assert = require('node:assert/strict');
const {test} = require('node:test');
const {createStore} = require('../dist/notice-desk.js');
const office = 'staff-office';
const principal = 'principal-cedar';
const sample = {title:'Fictional Reading Day', body:'Bring a book to the demo library.', audience:'community'};
const browserStorage = () => {
  let value;
  return {getItem: () => value, setItem: (_key, next) => { value = next; }};
};
test('draft, edit, publish, retire and reload are local only', () => {
  const storage = browserStorage(), store = createStore(storage);
  const draft = store.change(office, 'save', sample);
  assert.equal(draft.status,'draft');
  assert.deepEqual(store.noticesFor(principal), []);
  store.change(principal,'save',{...sample,id:draft.id,title:'Fictional Book Day'});
  assert.equal(store.staffList(office).length,1);
  store.change(office,'publish',{id:draft.id});
  assert.equal(createStore(storage).noticesFor('guardian-a')[0].title, 'Fictional Book Day');
  assert.equal(store.noticesFor('student-a')[0].body, sample.body);
  assert.equal(store.noticesFor('student-b')[0].category, 'Notices');
  assert.throws(() => store.change(principal,'save',{...sample,id:draft.id}), /Only drafts/);
  store.change(principal,'correct',{...sample,id:draft.id,title:'Corrected Reading Day'});
  assert.equal(store.noticesFor('student-a')[0].title,'Corrected Reading Day');
  store.change(principal,'retire',{id:draft.id});
  assert.deepEqual(createStore(storage).noticesFor(principal), []);
  assert.equal(store.staffList(office)[0].status,'retired');
  assert.throws(() => store.change(office,'publish',{id:draft.id}), /cannot change/);
  assert.deepEqual(createStore(browserStorage()).staffList(office), []);
});
test('explicit audience and editor allowlists deny other fictional personas', () => {
  const store = createStore(browserStorage());
  for (const audience of ['staff','community']) {
    const {id} = store.change(office,'save',{...sample,audience});
    store.change(office,'publish',{id});
  }
  for (const persona of ['student-pine','guardian-unlinked','visitor','website-public',undefined,'admin','toString']) {
    assert.deepEqual(store.noticesFor(persona), []);
    assert.deepEqual(store.staffList(persona), []);
    assert.throws(() => store.change(persona,'save',sample), /Choose a fictional/);
  }
  for (const persona of ['teacher-a','student-a','student-b','guardian-a']) {
    assert.deepEqual(store.staffList(persona), []);
    assert.throws(() => store.change(persona,'save',sample), /Choose a fictional/);
  }
  for (const persona of [office,principal,'teacher-a']) assert.equal(store.noticesFor(persona).length,2);
  for (const persona of ['student-a','student-b','guardian-a']) assert.equal(store.noticesFor(persona).length,1);
});
test('validates content/status and works if browser storage throws', () => {
  const store = createStore({getItem(){ throw Error('unavailable'); },setItem(){ throw Error('unavailable'); }});
  assert.throws(() => store.change(office,'save',{...sample,title:' '}), /Enter a title/);
  assert.throws(() => store.change(office,'save',{...sample,audience:'public'}), /Choose a fictional audience/);
  assert.throws(() => store.change(office,'retire',{id:'absent'}), /cannot change/);
  const {id} = store.change(office,'save',sample);
  store.change(office,'publish',{id});
  assert.equal(store.noticesFor('student-a').length,1);
});
test('mount renders simulated workflow and uses text-only notice content', () => {
  const {mount,noticesFor} = require('../dist/notice-desk.js');
  class Element {
    constructor(tag, ownerDocument) {
      Object.assign(this,{tag,ownerDocument,children:[],dataset:{},events:{},textContent:''});
    }
    append(...nodes) { this.children.push(...nodes); }
    replaceChildren() { this.children = []; }
    setAttribute(name,value) { this[name] = value; }
    addEventListener(name,fn) { this.events[name] = fn; }
    fire(name) { this.events[name]({preventDefault(){}}); }
    focus() {}
    find(filter) {
      return filter(this) ? this : this.children.map(child => child.find(filter)).find(Boolean);
    }
    querySelector(selector) { return this.find(node => node.className === selector.slice(1)); }
  }
  const doc = {createElement: tag => new Element(tag,doc)};
  const host = doc.createElement('div');
  let persona = office, changes = 0;
  const view = mount(host,{getPersona:()=>persona,onChange:()=>changes++});
  assert.match(host.querySelector('.notice-disclaimer').textContent,/Simulation only.*stay in this browser/);
  const find = (tag,text) => host.find(node=>node.tag===tag && (text === undefined || node.textContent===text));
  const type = (title,body) => { find('input').value=title; find('textarea').value=body; };
  type('Fictional Demo','<em>This should display literally.</em>');
  find('select').value = 'community';
  find('form').fire('submit');
  find('button','Edit draft').fire('click');
  assert.equal(find('input').value,'Fictional Demo');
  find('input').value = 'Edited Fictional Demo';
  find('form').fire('submit');
  assert.equal(find('p','<em>This should display literally.</em>').textContent,'<em>This should display literally.</em>');
  find('button','Publish in demo').fire('click');
  assert.equal(noticesFor('student-a')[0].title, 'Edited Fictional Demo');
  find('button','Retire notice').fire('click');
  assert.deepEqual(noticesFor('student-a'), []);
  assert.equal(changes,4);
  persona = 'teacher-a'; view.refresh();
  assert.equal(host.children.length,0);
  view.unmount();
});
