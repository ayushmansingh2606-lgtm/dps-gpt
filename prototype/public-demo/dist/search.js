/* Grounded local retrieval over role-filtered, fictional briefing rows. */
(function(root) {
  "use strict";
  const day = /\b(today|daily|this morning|this afternoon|right now)\b/;
  const outside = /\b(tomorrow|yesterday|next (?:week|month|monday|tuesday|wednesday|thursday|friday|saturday|sunday)|last (?:week|month)|other campus)\b/;
  const categories = {
    Schedule: /\b(schedule|timetable|classes|class|periods?|events?|calendar)\b/,
    Deadlines: /\b(due|deadlines?|homework|assignments?|coursework|submissions?)\b/,
    Notices: /\b(notices?|news|announcements?|bulletins?)\b/
  };
  const stop = new Set("a about an and any are as at be can could current do for from give have how i in is it know list me my of on please s show tell that the there this time to today update updates want was what when where which who will with would we you your".split(" "));
  const aliases = { labs:"lab", laboratory:"lab", libraries:"library", deadlines:"due", assignment:"due", assignments:"due" };
  const clean = value => value.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim();
  const terms = value => [...new Set(clean(value).split(" ").filter(x => x && !stop.has(x)).map(x=>aliases[x]||x))];
  function answer(question, digest) {
    const text = clean(question);
    const out = (items, reply, warning=null) => ({...digest,items,reply,warning});
    const unsupported = () => out([],"I couldn’t find that in the records for this demo role. Try asking about a listed class, deadline or notice.");
    if (/^(hi|hello|hey|help|what can i ask|what can you do)$/.test(text)) {
      return out([],"I can look up schedules, deadlines and notices from fictional school records. Try “When is the science lab?” or “What’s due today?”");
    }
    if (/^(who am i|what role am i viewing as|what role am i|which persona am i)$/.test(text)) {
      return out([],"You’re viewing the demo as " + digest.persona + ".");
    }
    if (!text || outside.test(text)) return unsupported();
    if (/^(?:what s new(?: for me today)?|daily briefing|(?:show )?(?:my |the )?daily briefing|today|what do i have today|what is happening today|what s happening today)$/.test(text)) {
      return out(digest.items,"Here’s your school briefing.",digest.warning);
    }
    const searchTerms = terms(text);
    const selected = Object.entries(categories).filter(([,regex])=>regex.test(text)).map(([key])=>key);
    const matched = digest.items.map(item=>{
      const title = terms(item.title);
      const required = searchTerms.filter(token=>token !== "due");
      const candidates = required.filter(token=>title.includes(token));
      // An overlapping generic term must not turn a different named event into a match.
      const score = !required.length || candidates.length !== required.length ? 0 :
        candidates.reduce((sum,token)=>sum + (token.length > 4 ? 3 : token.length > 2 || /[0-9]/.test(token) ? 2 : 0),0);
      return {item,score};
    }).filter(x=>x.score>0 && (!selected.length || selected.includes(x.item.category)));
    const best = Math.max(0,...matched.map(x=>x.score));
    if (best) return out(matched.filter(x=>x.score===best).map(x=>x.item),"Here’s what I found.");
    const general = /^(?:(?:show|list|check) (?:all |me |me my |my |the )?|what s |what are (?:my |the )?|what is (?:my |the )?|do i have (?:any )?|any )?(?:today s |my |school )?(?:schedule|timetable|classes|periods|events|calendar|due|deadlines|homework|assignments|coursework|submissions|notices|news|announcements|bulletins)(?: (?:and|or) (?:my |school )?(?:schedule|deadlines|homework|notices|announcements))?(?: today| this morning| this afternoon)?$/;
    if (selected.length && (general.test(text) || /^(?:what(?: s| is) (?:my )?(?:homework|due)|what classes do i have|what homework do i have)(?: today)?$/.test(text))) {
      const items = digest.items.filter(item=>selected.includes(item.category));
      return out(items,items.length ? "Here’s what I found." : "No verified items for that question in this demo.",digest.warning);
    }
    if (day.test(text) && /^(?:what do i need to know|what should i know|brief me)/.test(text)) {
      return out(digest.items,"Here’s your school briefing.",digest.warning);
    }
    return unsupported();
  }
  root.demoAnswer = answer;
  if (typeof module !== "undefined") module.exports = answer;
})(globalThis);
