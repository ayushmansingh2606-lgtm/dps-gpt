const TIME_ZONE = 'Asia/Kolkata';
const office = { title:'DPS Varanasi school office', url:'https://dpsvaranasi.com/contact-us' };
function todayInIndia(now) {
  const pieces = Object.fromEntries(new Intl.DateTimeFormat('en-CA',{
    timeZone:TIME_ZONE, year:'numeric', month:'2-digit', day:'2-digit'
  }).formatToParts(now).map(({type,value})=>[type,value]));
  return [pieces.year,pieces.month,pieces.day].join('-');
}
function addDays(date, days) {
  const stamp = new Date(date + 'T00:00:00Z');
  stamp.setUTCDate(stamp.getUTCDate()+days);
  return stamp.toISOString().slice(0,10);
}
function validDate(date) { try { return addDays(date,0)===date; } catch { return false; } }
const unknown = (answer) => ({answer, sources:[office]});
const checks = {
  holiday: /\b(holidays?|closed|open|chhutti|chutti|band)\b|छुट्टी|अवकाश|बंद|खुल/u,
  timing: /\b(time|timings?|hours|schedule|samay)\b|समय|टाइमिंग/u,
  admissions: /\b(admissions?|enrol\w*|registrations?|apply|dakhila)\b|प्रवेश|दाखिला|एडमिशन/u,
  general: /\b(notices?|circulars?|updates?|announcements?|calendar)\b|सूचना|कैलेंडर/u
};
export function answerNotice(question, notices, now=new Date()) {
  const q = question.normalize('NFKC').toLowerCase().trim();
  const date = todayInIndia(now);
  const dates = [...q.matchAll(/\b\d{4}-\d{2}-\d{2}\b/g)].map(m=>m[0]);
  const tomorrow = /\b(tomorrow|kal)\b|कल/u.test(q);
  const sameDay = /\btoday\b|आज/u.test(q);
  if (dates.length > 1 || (tomorrow && sameDay) || (dates.length && (tomorrow || sameDay)) || (dates.length && !validDate(dates[0]))) {
    return unknown('Which date should I check? Please give one date in YYYY-MM-DD format.');
  }
  if (!dates.length && /\b(mon(day)?|tue(sday)?|wed(nesday)?|thu(rsday)?|fri(day)?|sat(urday)?|sun(day)?|next week|next month|yesterday|\d{1,2}[\/-]\d{1,2}|\d{1,2}(?:st|nd|rd|th)?\s+(?:jan(?:uary)?|feb(?:ruary)?|march|april|may|june|july|aug(?:ust)?|sept?(?:ember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?))\b/i.test(q)) {
    return unknown('Please give the exact date as YYYY-MM-DD, so I check the right school day.');
  }
  const requested = dates[0] ?? (tomorrow ? addDays(date,1) : date);
  const topics = Object.entries(checks).filter(([,re])=>re.test(q)).map(([name])=>name);
  if (!topics.length) return unknown('I can check approved school notices about holidays, timings and admissions. Try “Is school open tomorrow?” or “What are today’s school timings?”');
  const broad = topics.length === 1 && topics[0] === 'general';
  const matching = notices.filter(n=>(broad || topics.includes(n.category)) && n.start<=requested && n.end>=requested).slice(0,4);
  if (!matching.length) return unknown('I don’t have a confirmed notice for ' + requested + ' (India time). That doesn’t mean school is open or closed. Please check with the school office.');
  return {
    answer:(matching.length>1?'I found multiple approved notices for ':'Approved notice for ')+requested+' (India time):\n\n'+matching.map(n=>n.title+'\n'+n.body).join('\n\n')+(matching.length>1?'\n\nIf the notices differ or don’t cover your class, check with the school office.':''),
    sources:matching.map(n=>({title:n.title,url:n.sourceUrl || '/?notice='+encodeURIComponent(n.id)}))
  };
}
