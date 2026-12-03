const assert=require("node:assert/strict");
const answer=require("../dist/search.js");
const {data}=require("./demo-data.json");
const query=(role,text)=>answer(text,data[role].briefing);
const only=(role,text,expected)=>assert.deepEqual(query(role,text).items.map(x=>x.title),expected);
only("student-a","When is my science lab?",["Student A science lab"]);
only("student-a","What's due today?",["Student A reading log due"]);
only("student-b","What's my homework?",["Student B geometry worksheet due"]);
only("guardian-unlinked","What is the reading log due time?",[]);
only("guardian-a","Can you tell me about the reading log?",["Student A reading log due"]);
only("teacher-a","When is lab supervision?",["Class 7A lab supervision"]);
only("teacher-a","When is the exam supervision?",[]);
only("visitor","When is the open house?",["Library open house"]);
only("student-pine","When is the activity fair?",["Pine activity fair"]);
only("student-pine","When is the library open house?",[]);
only("student-a","When is the science lab tomorrow?",[]);
only("student-a","What is the principal's name?",[]);
only("student-a","What's the weather?",[]);
only("student-a","What are the school notices?",["Library open house"]);
only("student-a","Show my schedule and deadlines",["Student A science lab","Student A reading log due"]);
assert(query("visitor","Who am I?").reply.includes("Visitor"));
assert(query("visitor","What can I ask?").reply.includes("fictional"));
const rows=query("student-a","What do I have today?").items;
assert(rows.length===3 && rows.every(x=>x.source && x.updated));
console.log("18 hosted retrieval and scope checks passed.");
only("guardian-a","When is the reading log due?",["Student A reading log due"]);
only("guardian-unlinked","When is the reading log due?",[]);
only("principal-cedar","Do we have an attendance update?",["Campus attendance: 284 of 300 students present (95% rounded)"]);
only("principal-cedar","When is the reading log due?",[]);
only("visitor","Do we have an attendance update?",[]);
assert.equal(query("principal-cedar","Show my notices").items.length,2);
console.log("6 additional guided-tour and principal-scope checks passed.");
const robustness = [
 "?", "???", "🙂", "& <tag>", "??? schedule", "tell me more", "What is DPS GPT?",
 "Who is the principal?", "Will it rain?", "When is the school bus tomorrow?", "Schedule",
 "What’s due?", "Show my notices", "a".repeat(300), "आज क्या है?", "नमस्ते", "¿Qué hay hoy?",
 "Why?", "What is 2+2?", "Can you sign me in?", "show my grades", "what do i have today"
];
let answered=0;
for (const p of Object.keys(data)) for (const question of robustness) {
  const result=query(p,question);
  assert.equal(typeof result.reply,"string");
  assert(result.reply.trim().length>0);
  assert(Array.isArray(result.items));
  assert(Array.isArray(result.suggestions));
  if (!result.items.length && !result.reply.startsWith("You’re")) {
    assert(result.suggestions.length>0);
    for (const example of result.suggestions) assert(query(p,example).reply.trim());
  }
  answered++;
}
const fallback=query("guardian-unlinked","Where does Student A live?");
assert.equal(fallback.items.length,0);
assert.deepEqual(fallback.suggestions,["Show my notices"]);
assert.match(query("principal-cedar","what").reply,/What would you like to check/);
console.log(answered + " reply-coverage cases passed across all demo roles.");
