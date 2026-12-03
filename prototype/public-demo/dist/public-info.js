/* Curated factual pointers to public DPS Varanasi pages, not a live school feed. */
(function(root) {
  "use strict";
  const checked = "3 December 2026";
  const info = {
    admissions: {title:"Admissions overview", url:"https://dpsvaranasi.com/admissions/overview",
      summary:"The admissions page is the starting point for enrolment and school visits. Check the official page or contact the admissions office for current dates, availability and fees."},
    academics: {title:"Academic programmes", url:"https://dpsvaranasi.com/approach/academics",
      summary:"DPS Varanasi describes its Foundational, Preparatory, Middle, Secondary, and Senior Secondary stages. The school lists Chetna for grades 6–8 and Samarpan for grades 9–10."},
    facilities: {title:"Academic facilities", url:"https://dpsvaranasi.com/facilities/academics-facilities",
      summary:"The school lists a library, STEM and language labs, and a Tinkering Lab on its academic facilities page."},
    sports: {title:"Sports and recreation", url:"https://dpsvaranasi.com/facilities/sports-recreation",
      summary:"The school lists activities including chess, swimming, football, cricket and basketball. Check with the school for availability and schedules."},
    transport: {title:"School transportation", url:"https://dpsvaranasi.com/facilities/transportation",
      summary:"DPS Varanasi has an official page describing its school transport service. This demo has no live tracking, routes or child-specific transport information."},
    contact: {title:"School contact page", url:"https://dpsvaranasi.com/contact-us",
      summary:"The school’s contact page lists separate admin and campus locations, along with its official general mailbox, info@dpsvaranasi.com."}
  };
  const suggestions = ["How do I apply?", "What grades are in Chetna?", "What sports are listed?", "How do I contact the school?"];
  const pairs = [
    ["admissions", /\b(admissions?|enrol\w*|enroll\w*|apply|applying|applicat\w*|fees?|school visit|registration)\b/],
    ["academics", /\b(academics?|curriculum|grades?|classes|chetna|samarpan|jigyasa|aanandam|programmes?|programs?)\b/],
    ["facilities", /\b(library|lab(?:orator\w*|s)?|tinkering|stem|facilities)\b/],
    ["sports", /\b(sports?|recreation|chess|swimming|football|cricket|basketball|skating|karate|badminton|yoga)\b/],
    ["transport", /\b(transport\w*|school bus|buses?|commute|gps|route)\b/],
    ["contact", /\b(contact|location|located|address|directions|email|phone|mailbox|where is the (?:school|campus))\b/]
  ];
  function websiteAnswer(question) {
    const text=String(question??"").normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim();
    const response=(reply,pages=[])=>({reply,publicWebsite:true,items:[],pages,checked,suggestions:pages.length?[]:suggestions});
    if (/\b(my|child(?: s)?|student s) (?:marks|grades|results|attendance|records?|bus|address|password|account)\b|\b(track|tracking).{0,35}\b(child|student|bus)\b|\b(log ?in|sign ?in|password)\b/.test(text)) {
      return response("This section only uses public school pages. It can’t access an individual student’s information, accounts or live tracking.");
    }
    if (/^(?:show |browse |open )?(?:(?:dps varanasi |official |school )?website(?: info(?:rmation)?)?|public school info(?:rmation)?|what can i ask|help)$/.test(text)) {
      return response("Ask about admissions, academic programmes, facilities, sports, transport or school contact details. I’ll point you to the school’s official pages.");
    }
    const keys=pairs.filter(([,pattern])=>pattern.test(text)).map(([key])=>key);
    // Treat a request to contact admissions as a contact lookup, not a status claim.
    if (keys.length) return response("Here’s what the school’s public website says. Follow the source for the latest details.",keys.map(key=>info[key]));
    return response("I couldn’t verify that from the public pages included in this demo. I won’t guess. Try one of the topics below.");
  }
  const requestsWebsite = text => /\b(?:dps\s+varanasi|official\s+(?:school\s+)?website|school\s+website)\b/i.test(String(text));
  const api={websiteAnswer,requestsWebsite,info};
  root.publicSchoolInfo=api;
  if (typeof module!=="undefined")module.exports=api;
})(globalThis);
