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
    const text = clean(String(question ?? ""));
    const promptByCategory = {Schedule:"Show my schedule",Deadlines:"What’s due?",Notices:"Show my notices"};
    const suggestions = [...new Set(digest.items.map(item=>promptByCategory[item.category]).filter(Boolean))];
    if (!suggestions.length) suggestions.push("What can I ask?");
    const out = (items, reply, warning=null, next=[]) => ({...digest,items,reply,warning,suggestions:next});
    const unsupported = () => out([],"I couldn’t find that in the fictional records for this demo role. Try one of the questions below.",null,suggestions);
    if (/^(hi|hello|hey|namaste|help|what can i ask|what can you do|what is dps gpt|what s dps gpt|how does (this|the) demo work)$/.test(text)) {
      return out([],"I can look up schedules, deadlines and notices from fictional school records. The demo only uses records for the role you selected.",null,suggestions);
    }
    if (/^(who am i|what role am i viewing as|what role am i|which persona am i)$/.test(text)) {
      return out([],"You’re viewing the demo as " + digest.persona + ".");
    }
    if (outside.test(text)) return out([],"This demo only contains records for one fictional school day, 3 December 2026. I don’t have verified records for other dates or campuses in this view.",null,suggestions);
    if (!text || /^(what|when|where|how|why|who|can you tell me|tell me more|more|details)$/.test(text)) {
      return out([],"What would you like to check? You can ask about a specific class, deadline, or school notice.",null,suggestions);
    }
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
      return out(items,items.length ? "Here’s what I found." : "I don’t see any verified items in that category for this demo role.",digest.warning,items.length ? [] : suggestions);
    }
    if (day.test(text) && /^(?:what do i need to know|what should i know|brief me)/.test(text)) {
      return out(digest.items,"Here’s your school briefing.",digest.warning);
    }
    return unsupported();
  }
  root.demoAnswer = answer;
  if (typeof module !== "undefined") module.exports = answer;
})(globalThis);
