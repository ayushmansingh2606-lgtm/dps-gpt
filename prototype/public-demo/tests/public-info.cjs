const assert=require("node:assert/strict");
const {websiteAnswer,requestsWebsite,info}=require("../dist/public-info.js");
const queries=[
 ["How do I apply?", "admissions"], ["What grades are in Chetna?", "academics"],
 ["Is there a STEM lab?", "facilities"], ["Is swimming listed?", "sports"],
 ["Is there a school bus?", "transport"], ["How do I contact the school?", "contact"]
];
for(const [q,k] of queries){
 const a=websiteAnswer(q);
 assert(a.publicWebsite && a.checked && a.pages[0].url===info[k].url && a.items.length===0);
 assert.equal(new URL(a.pages[0].url).hostname,"dpsvaranasi.com");
}
for(const q of ["What are my grades?", "Track my child’s bus", "Show my password"]){
 const a=websiteAnswer(q);assert(a.reply && a.pages.length===0 && a.items.length===0&&a.suggestions.length);
}
assert(requestsWebsite("DPS Varanasi opening hours"));
assert(!requestsWebsite("What is my homework?"));
assert(websiteAnswer("fees").pages[0].summary.includes("current dates"));
assert(websiteAnswer("Who won yesterday’s match?").pages[0].url===info.contact.url);
const screenshot = "when new admission start";
assert(requestsWebsite(screenshot));
assert.match(websiteAnswer(screenshot).reply,/2027–28 registration as open/);
assert.match(websiteAnswer(screenshot).reply,/did not give an exact opening date/);
for(const q of ["admision कब शुरू", "where to contact for admission", "school timing", "what time does school start", "when can i meet my teacher", "is tomorrow a school holiday", "कल छुट्टी है"]) assert(requestsWebsite(q),q);
assert.match(websiteAnswer("where to contact for admission").pages[0].summary,/8929591954/);
assert.equal(websiteAnswer("When can I meet my teacher?").pages[0].title,"Meeting a teacher");
assert.match(websiteAnswer("school timing").pages[0].summary,/7:00 am–1:00 pm/);
assert.match(websiteAnswer("school holidays").reply,/couldn’t verify a current holiday list/);
assert.equal(websiteAnswer("school timing and holidays").pages.length,2);
assert.match(websiteAnswer("is the admission deadline tomorrow?").reply,/closing deadline/);
for(const q of ["What is my homework?", "When is my science lab?", "Show my notices", "What is the child attendance?"]) assert(!requestsWebsite(q),q);
console.log("Public-source and privacy checks passed, including the exact screenshot query, common misspellings, contacts, class timings, and unverified holidays.");
