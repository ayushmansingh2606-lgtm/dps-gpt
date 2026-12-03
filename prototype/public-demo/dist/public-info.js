/* Curated factual pointers to public DPS Varanasi pages, not a live school feed. */
(function(root) {
  "use strict";
  const checked = "3 December 2026";
  const normalize = question => String(question??"").normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}\p{M}]+/gu," ").trim();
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
      summary:"For admissions, the school’s contact page lists +91 8929591954 under its Admin Office. You can also email info@dpsvaranasi.com. The page lists separate office and campus locations."},
    teachers: {title:"Meeting a teacher",url:"https://dpsvaranasi.com/contact-us",
      summary:"The school FAQ says parents and teachers connect through scheduled meetings and orientations. Ask the school office to arrange a meeting or direct you to the right teacher: info@dpsvaranasi.com. This demo does not list private staff contacts."},
    timings: {title:"School timings by class",url:"https://dpsvaranasi.com/contact-us",
      summary:"The school FAQ lists these regular hours: Nursery to Class II, 9:15 am–2:00 pm; Classes III–V, 9:15 am–3:15 pm; Classes VI–XII, 7:00 am–1:00 pm. Check with the school for temporary changes."},
    holidays: {title:"School office and holiday confirmation",url:"https://dpsvaranasi.com/contact-us",
      summary:"For a specific date, contact the school office at info@dpsvaranasi.com. An older calendar isn’t confirmation of a current closure."}
  };
  const suggestions = ["When do admissions start?", "How can I meet a teacher?", "What are the school timings?", "How do I contact the school?"];
  const pairs = [
    ["admissions", /\b(admi(?:s{1,2})ions?|enrol\w*|apply|applying|applicat\w*|fees?|school visit|registration|enquir\w*|inquir\w*)\b|प्रवेश|दाखिला/],
    ["academics", /\b(academics?|curriculum|grades?|classes|chetna|samarpan|jigyasa|aanandam|programmes?|programs?)\b/],
    ["facilities", /\b(library|lab(?:orator\w*|s)?|tinkering|stem|facilities)\b/],
    ["sports", /\b(sports?|recreation|chess|swimming|football|cricket|basketball|skating|karate|badminton|yoga)\b/],
    ["transport", /\b(transport\w*|school bus|buses?|commute|gps|route)\b/],
    ["contact", /\b(contact|location|located|address|directions|email|phone|mailbox|where is the (?:school|campus))\b/]
  ];
  function websiteAnswer(question) {
    const text=normalize(question);
    const response=(reply,pages=[])=>({reply,publicWebsite:true,items:[],pages,checked,suggestions:pages.length?[]:suggestions});
    if (/\b(my|child(?: s)?|student s) (?:marks|grades|results|attendance|records?|bus|address|password|account)\b|\b(track|tracking).{0,35}\b(child|student|bus)\b|\b(log ?in|sign ?in|password)\b/.test(text)) {
      return response("This section only uses public school pages. It can’t access an individual student’s information, accounts or live tracking.");
    }
    if (/^(?:show |browse |open )?(?:(?:dps varanasi |official |school )?website(?: info(?:rmation)?)?|public school info(?:rmation)?|what can i ask|help)$/.test(text)) {
      return response("Ask about admissions, academic programmes, facilities, sports, transport or school contact details. I’ll point you to the school’s official pages.");
    }
    const admission = pairs[0][1].test(text);
    const starts = /\b(when|start\w*|opens?|opening|open now|date|deadline|last day|close[sd]?|closing|session|academic year|currently)\b|कब|तारीख/.test(text);
    const contact = /\b(contact|phone|call|number|email|reach|office|address|helpline)\b|संपर्क|फोन/.test(text);
    if (admission && /\b(my|our|child s) (?:admission|application) (?:status|result|id)\b/.test(text)) {
      return response("I can’t check an individual application. Please contact the school admissions office.", [info.contact]);
    }
    if (admission && starts) {
      const kind=/\b(deadline|last day|last date|clos\w*)\b/.test(text) ? "closing deadline" : "opening date";
      return response("The official school page showed 2027–28 registration as open when checked. It did not give an exact "+kind+". Please confirm current dates and availability with the admissions office.", [info.admissions,info.contact]);
    }
    if (admission && contact) return response("Here’s the official admissions contact.", [info.contact,info.admissions]);
    if (/\b(teacher(?: s|s)?|teaching staff|faculty|parent teacher|ptm)\b|टीचर|शिक्षक/.test(text)) {
      return response("Here’s the route the school provides for meeting a teacher.", [info.teachers,info.contact]);
    }
    const wantsHolidays = /\b(holidays?|vacation|winter break|summer break|school (?:closed|closure)|academic calendar|chhutti)\b|छुट्टी|अवकाश/.test(text);
    const wantsTimings = /\b(school (?:hours|timings?|time)|what time (?:does|is) (?:the )?school|school (?:starts?|ends?)|class [a-z0-9]+ timings?)\b|स्कूल का समय|स्कूल टाइमिंग/.test(text);
    if (wantsHolidays && wantsTimings) {
      return response("The school publishes regular class-wise hours. I couldn’t verify a current holiday list or closure from the official pages in this demo.", [info.timings,info.holidays]);
    }
    if (wantsHolidays) return response("I couldn’t verify a current holiday list or closure for that date from the official pages in this demo.", [info.holidays]);
    if (wantsTimings) return response("Here are the regular hours the school publishes. They are not a live closure or timetable feed.", [info.timings]);
    const keys=pairs.filter(([,pattern])=>pattern.test(text)).map(([key])=>key);
    // Treat a request to contact admissions as a contact lookup, not a status claim.
    if (keys.length) return response("Here’s what the school’s public website says. Follow the source for the latest details.",keys.map(key=>info[key]));
    return response("I couldn’t verify that from the official pages in this demo. The school office is the best place to confirm it.",[info.contact]);
  }
  function requestsWebsite(question) {
    const text = normalize(question);
    return /\b(?:dps varanasi|official (?:school )?website|school website)\b/.test(text)
      || pairs[0][1].test(text)
      || /\b(holidays?|vacation|winter break|summer break|school (?:closed|closure|hours|timings?|time|starts?|ends?)|academic calendar|chhutti)\b|छुट्टी|अवकाश|स्कूल का समय|स्कूल टाइमिंग/.test(text)
      || /\b(what time (?:does|is) (?:the )?school|class [a-z0-9]+ timings?|teacher(?: s|s)?|faculty|ptm|parent teacher)\b|टीचर|शिक्षक/.test(text)
      || /\b(contact (?:the )?school|school contact|school (?:office|address|phone|email|location)|where is (?:the )?(?:campus|school)|chetna|samarpan|jigyasa|aanandam|school bus|sports facilities|stem lab)\b/.test(text);
  }
  const api={websiteAnswer,requestsWebsite,info};
  root.publicSchoolInfo=api;
  if (typeof module!=="undefined")module.exports=api;
})(globalThis);
