/* Public school conversation context. No user text or identifiers are retained. */
(function (root) {
  "use strict";
  const records = root.publicSchoolInfo || (typeof module !== "undefined" ? require("./public-info.js") : null);
  const normalize = value => String(value ?? "").normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}\p{M}]+/gu, " ").trim();
  const admission = /\b(admi(?:s{1,2})ions?|enrol\w*|registration|school fees|apply to (?:the )?school)\b|प्रवेश|दाखिला|एडमिशन/;
  const date = /\b(when|open\w*|start\w*|date|deadline|clos\w*|kab|shuru|shuroo)\b|कब|शुरू|तारीख|खुल|अंतिम/;
  const contact = /\b(contact|phone|email|whatsapp|helpline|office|number|sampark)\b|संपर्क|फ़ोन|फोन|नंबर|कार्यालय/;
  const timing = /\b(school (?:ke |ki |ka )?(?:timings?|time|hours)|class [0-9ivx]+ (?:ki |ka )?(?:timings?|time)|(?:school )?kitne baje)\b|स्कूल का समय|स्कूल टाइमिंग|कितने बजे/;
  const holidays = /\b(holidays?|chh?utti|school clos(?:ed|ure)|vacations?)\b|छुट्टी|अवकाश/;
  const teachers = /\b(teacher|teachers|faculty|ptm)\b|टीचर|शिक्षक/;
  const privateQuery = /\b(?:my|our|mere?|meri|mera|personal|private|student s|child s)\s+(?:(?:child|student|application|admission)\s+)?(?:s\s+)?(?:marks|grades|results?|attendance|contact|phone|address|password|records?|bus|status|id)\b|\b(?:track|lookup)\b.{0,30}\b(?:child|student|bus)\b|\b(?:password|otp|aadhaar|aadhar)\b|निजी|व्यक्तिगत|आधार|मेरे (?:बच्चे|बेटे|बेटी).{0,18}(?:अंक|उपस्थिति|बस|आवेदन)|\b(?:application|admission) (?:status|result|id)\b/;
  const seats = /\b(seats?|places?|available|vacanc\w*|khaali|khali)\b|सीट|खाली|उपलब्ध/;
  const followUp = /^(?:(?:and |also )?(?:what about (?:the )?|how about (?:the )?|what is (?:the )?|can i have (?:the )?|aur |for |and )?(?:the )?(?:class|grade|kaksha|कक्षा|क्लास|phone|contact|number|email|office|opening date|closing date|deadline|seats?|fees?|kab|कब|फोन(?: नंबर)?|नंबर|संपर्क|तारीख)(?: [0-9०-९ivx]+)?(?: ke liye| ka kya| के लिए| का क्या)?|(?:what|how) about (?:it|them))$/;
  const hindiDigits = value => (value || "").replace(/[०-९]/g, digit => String("०१२३४५६७८९".indexOf(digit)));
  const roman = ["", "i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x", "xi", "xii"];
  function resolve(question, previous, persona) {
    if (!records) return null;
    const q = normalize(question);
    if (!q) return null;
    const hi = /\p{Script=Devanagari}/u.test(q);
    const hinglish = !hi && /\b(aap|kab|hai|kaise|kya|aur|sampark|baje|liye|chh?utti)\b/.test(q);
    const t = (en, hindi, mixed) => hi ? hindi : hinglish ? mixed : en;
    const publicMode = persona === "website-public" || previous?.scope === "public";
    const explicit = admission.test(q) || timing.test(q) || holidays.test(q) ||
      (contact.test(q) && /\b(?:school|dps)\b|स्कूल|विद्यालय/.test(q)) ||
      /\b(?:dps varanasi|official school|school website)\b/.test(q);
    const pick = q.match(/(?:\b(?:class|grade|kaksha) |कक्षा |क्लास )([0-9०-९]+|xii|xi|ix|viii|vii|vi|iv|iii|ii|i|v|x)(?![a-z0-9])/);
    const grade = pick ? Number(hindiDigits(pick[1])) || roman.indexOf(pick[1]) : null;
    const isFollowUp = publicMode && (followUp.test(q) || (pick && /\b(?:what about|how about|ke liye|ka kya)\b|के लिए|का क्या/.test(q)));
    if (!explicit && !isFollowUp && persona !== "website-public") return null;
    if (privateQuery.test(q)) {
      if (!publicMode) return null;
      const answer = records.websiteAnswer("public school info");
      answer.reply = t("I can only use public school information, not personal records or application status. Please contact the school office.", "मैं केवल सार्वजनिक स्कूल जानकारी दे सकता हूँ, निजी रिकॉर्ड या आवेदन की स्थिति नहीं। कृपया स्कूल कार्यालय से संपर्क करें।", "Main sirf public school information de sakta hoon, personal records ya application status nahi. School office se contact karein.");
      answer.pages = [records.info.contact];
      return {answer, context:null};
    }
    const topic = admission.test(q) ? "admissions" : timing.test(q) ? "timings" : holidays.test(q) ? "holidays" : teachers.test(q) ? "teachers" :
      isFollowUp && previous?.topic ? previous.topic : contact.test(q) ? "contact" : null;
    const base = records.websiteAnswer("public school info");
    const answer = (reply, pages, suggestions = []) => ({answer:{...base, reply, pages, suggestions},context:{scope:"public",topic}});
    const phone = records.info.contact;
    if ((topic === "admissions" || topic === "contact") && contact.test(q) && !/\b(address|location|map|directions)\b|पता/.test(q)) {
      return answer(t("For admissions, call the school’s Admin Office at +91 8929591954 or email info@dpsvaranasi.com.", "प्रवेश के लिए स्कूल के प्रशासनिक कार्यालय को +91 8929591954 पर कॉल करें या info@dpsvaranasi.com पर ईमेल करें।", "Admission ke liye school Admin Office ko +91 8929591954 par call karein ya info@dpsvaranasi.com par email karein."), [phone]);
    }
    if (topic === "admissions" && /\b(?:fees?|tuition)\b|शुल्क|फीस/.test(q)) {
      return answer(t("I couldn’t verify current fees from the official pages in this demo. Please contact the admissions office for the applicable amount and any additional charges.", "मैं आधिकारिक पेजों से वर्तमान फीस की पुष्टि नहीं कर सका। सही राशि और अतिरिक्त शुल्क के लिए प्रवेश कार्यालय से पूछें।", "Official pages se current fees verify nahi hui. Sahi amount aur additional charges ke liye admissions office se poochhein."), [records.info.admissions,phone]);
    }
    if (topic === "admissions" && (date.test(q) || grade || seats.test(q))) {
      const prefix = grade ? t("For Class " + grade + ": ", "कक्षा " + grade + " के लिए: ", "Class " + grade + " ke liye: ") : "";
      // Reuse the curated status instead of recording a second source of truth for the English answer.
      const official = records.websiteAnswer(/deadline|clos|last|अंतिम/.test(q) ? "admissions deadline" : "when do admissions open");
      const detail = t(official.reply, "जाँच के समय आधिकारिक पेज पर 2027–28 का पंजीकरण खुला दिख रहा था। सटीक तारीख और उपलब्ध सीटों की पुष्टि नहीं हुई है। प्रवेश कार्यालय से पूछें।", "Check karne par official page par 2027–28 registration open dikh raha tha. Exact dates aur seats confirm nahi hain; admissions office se poochhein.");
      const availability = grade || seats.test(q) ? t(" I couldn’t verify seat availability or class-specific dates.", " किसी खास कक्षा की सीटों या तारीखों की पुष्टि नहीं है।", " Class ki seats ya dates verify nahi hain.") : "";
      return answer(prefix + detail + availability, official.pages, ["How do I contact admissions?", "What are the school timings?"]);
    }
    if (topic === "timings" && grade >= 1 && grade <= 12) {
      const hours = grade <= 2 ? "9:15 am–2:00 pm" : grade <= 5 ? "9:15 am–3:15 pm" : "7:00 am–1:00 pm";
      return answer(t("Class " + grade + "’s published regular school hours are " + hours + ". Check with the school for temporary changes.", "कक्षा " + grade + " का प्रकाशित नियमित समय " + hours + " है। अस्थायी बदलावों के लिए स्कूल से पुष्टि करें।", "Class " + grade + " ki regular school timing " + hours + " hai. Temporary changes ke liye school se confirm karein."), [records.info.timings], ["What about Class 3?", "How do I contact the school?"]);
    }
    if (topic === "timings") return answer(t("The school publishes different regular hours by class. Which class are you asking about?", "स्कूल का नियमित समय कक्षा के अनुसार अलग है। आप किस कक्षा के बारे में पूछ रहे हैं?", "Regular timing class ke hisaab se alag hai. Aap kis class ke baare mein pooch rahe hain?"), [records.info.timings], ["Class 3", "Class 6"]);
    if (topic === "holidays" && !/\b(routes?|public transport)\b/.test(q)) return answer(t("I couldn’t verify a current holiday list or a closure for that date. Please confirm with the school office.", "मैं वर्तमान छुट्टियों की सूची या उस तारीख को स्कूल बंद होने की पुष्टि नहीं कर सका। कृपया स्कूल कार्यालय से पूछें।", "Current holiday list ya us date ki closure verify nahi hui. School office se confirm karein."), [records.info.holidays]);
    return topic ? {answer:null, context:{scope:"public",topic}} : null;
  }
  const api = { resolve };
  root.dpsConversation = api;
  if (typeof module !== "undefined") module.exports = api;
})(globalThis);
