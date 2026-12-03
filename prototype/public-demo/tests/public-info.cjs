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
for(const q of ["What are my grades?", "Track my child’s bus", "Show my password", "Who won yesterday’s match?"]){
 const a=websiteAnswer(q);assert(a.reply && a.pages.length===0 && a.items.length===0&&a.suggestions.length);
}
assert(requestsWebsite("DPS Varanasi opening hours"));
assert(!requestsWebsite("What is my homework?"));
assert(websiteAnswer("fees").pages[0].summary.includes("current dates"));
console.log("13 public-source, routing, and privacy checks passed.");
