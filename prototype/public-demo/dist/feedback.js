/* Browser-local feedback demo; not a message to the school. */
(function (root) {
  "use strict";
  const key = "dpsgpt-answer-feedback-v1";
  const limit = 100;
  const eventName = "dps-feedback-change";
  const reasons = Object.freeze({
    incorrect: "Incorrect answer",
    outdated: "Outdated information",
    unclear: "Not helpful or unclear",
    missing_source: "Missing or insufficient source",
    wrong_scope: "Answered for the wrong audience"
  });
  const labels = Object.freeze({
    admissions: "Admissions", calendar: "Calendar and holidays", timings: "School timings",
    teachers: "Teacher information", contact: "School contacts", facilities: "Facilities",
    academics: "Academic programmes", sports: "Sports", transport: "Transport",
    website: "School website", demo: "Fictional demo data"
  });
  const aliases = {
    admissions: ["admissions overview"], calendar: ["holidays", "school office and holiday confirmation"],
    timings: ["school timing", "school timings", "school timings by class"],
    teachers: ["faculty", "teacher information", "meeting a teacher"],
    contact: ["contacts", "school contacts", "school contact page"],
    facilities: ["academic facilities"], academics: ["academic programmes"],
    sports: ["sports and recreation"], transport: ["school transportation"],
    website: ["school website", "official website"],
    demo: ["demo data", "fictional demo data", "demo record"]
  };
  const category = new Map(Object.keys(labels).flatMap(id => [id, ...aliases[id]].map(label => [label, id])));
  const own = (object, value) => typeof value === "string" && Object.prototype.hasOwnProperty.call(object, value);
  function cleanCategories(sources) {
    if (!Array.isArray(sources)) return [];
    const exact = sources.slice(0, 8).map(label => typeof label === "string" && label.length <= 80
      ? category.get(label.trim().toLowerCase()) : null);
    return [...new Set(exact.filter(Boolean))].slice(0, 4);
  }
  function cleanRow(row) {
    if (!row || typeof row.id !== "string" || !/^[0-9a-z-]{1,90}$/.test(row.id)
      || !own(reasons, row.reason) || !["public", "fictional"].includes(row.kind)
      || !["open", "reviewed"].includes(row.status)) return null;
    return {id: row.id, reason: row.reason, kind: row.kind, status: row.status,
      sources: Array.isArray(row.sources) ? [...new Set(row.sources.slice(0,8).filter(value => own(labels,value)))].slice(0,4) : []};
  }
  function makeStore(getStorage) {
    let memory = [];
    let sessionOnly = false;
    function rows() {
      if (!sessionOnly) {
        try {
          const raw = getStorage().getItem(key);
          const parsed = raw && raw.length < 100_000 ? JSON.parse(raw) : [];
          memory = Array.isArray(parsed) ? parsed.slice(0, limit).map(cleanRow).filter(Boolean) : [];
        } catch {
          sessionOnly = true;
        }
      }
      return memory;
    }
    function save(next) {
      memory = next.slice(0, limit);
      if (!sessionOnly) {
        try { getStorage().setItem(key, JSON.stringify(memory)); }
        catch { sessionOnly = true; }
      }
      return sessionOnly ? "session" : "browser";
    }
    return {
      list: () => rows().map(row => ({...row, sources: [...row.sources]})),
      report(kind, sources, reason) {
        if (!own(reasons, reason)) return null;
        const id = root.crypto?.randomUUID?.() || Date.now().toString(36)+"-"+Math.random().toString(36).slice(2);
        return save([{id, reason, kind: kind === "public" ? "public" : "fictional",
          status: "open", sources: cleanCategories(sources)}, ...rows()]);
      },
      setStatus(id, status) {
        if (!["open", "reviewed"].includes(status)) return null;
        const current = rows();
        if (!current.some(row => row.id === id)) return null;
        return save(current.map(row => row.id === id ? {...row, status} : row));
      }
    };
  }
  const store = makeStore(() => root.localStorage);
  const refresh = doc => doc.dispatchEvent(new doc.defaultView.Event(eventName));
  function add(parent, tag, value, css) {
    const node = parent.ownerDocument.createElement(tag);
    node.textContent = value;
    if (css) node.className = css;
    parent.append(node);
    return node;
  }
  function buttonFor(container, {kind, sources, onReport} = {}) {
    const safeKind = kind === "public" ? "public" : "fictional";
    const safeSources = cleanCategories(sources);
    const details = add(container, "details", "", "feedback-control");
    const summary = add(details, "summary", "Report an issue");
    const form = add(details, "form", "", "feedback-form");
    add(form, "p", "This is saved in this browser only. Nothing is sent to the school.", "feedback-meta");
    const reasonLabel = add(form, "label", "What went wrong?");
    const select = add(reasonLabel, "select", "");
    select.required = true;
    const placeholder = add(select, "option", "Choose a reason");
    placeholder.value = "";
    Object.entries(reasons).forEach(([id, text]) => { add(select, "option", text).value = id; });
    const button = add(form, "button", "Save report");
    button.type = "submit";
    const notice = add(details, "p", "", "feedback-notice");
    notice.setAttribute("role", "status");
    notice.setAttribute("aria-atomic", "true");
    let reported = false;
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (reported) return;
      const result = store.report(safeKind, safeSources, select.value);
      if (!result) return;
      reported = true;
      if (typeof onReport === "function") onReport();
      summary.textContent = "Issue reported";
      notice.textContent = result === "browser" ? "Report saved in this browser." : "Browser storage is unavailable. Report saved for this page session only.";
      form.hidden = true;
      summary.focus();
      refresh(container.ownerDocument);
    });
    return details;
  }
  const mounts = new WeakMap();
  function mount(container) {
    mounts.get(container)?.();
    const doc = container.ownerDocument;
    const panel = add(container, "section", "", "feedback-review");
    const heading = add(panel, "h2", "Answer feedback");
    add(panel, "p", "Staff review demo. Reports belong to this browser, not a shared school inbox. No chat text or personal details are saved.", "feedback-meta");
    panel.setAttribute("aria-label", heading.textContent);
    const label = add(panel, "label", "Show reports");
    const filter = add(label, "select", "");
    [["open", "Open"], ["reviewed", "Reviewed"], ["all", "All statuses"]].forEach(([id, text]) => { add(filter, "option", text).value = id; });
    filter.value = "open";
    const notice = add(panel, "p", "", "feedback-notice");
    notice.setAttribute("role", "status");
    notice.setAttribute("aria-atomic", "true");
    const list = add(panel, "ul", "", "feedback-list");
    function render() {
      list.replaceChildren();
      const reports = store.list().filter(report => filter.value === "all" || report.status === filter.value);
      if (!reports.length) {
        add(list, "li", "No reports for this filter.", "feedback-empty");
        return;
      }
      for (const report of reports) {
        const item = add(list, "li", "", "feedback-item");
        add(item, "strong", reasons[report.reason]);
        add(item, "p", (report.status === "open" ? "Open" : "Reviewed") + " · " +
          (report.kind === "public" ? "Public school information" : "Fictional demo answer"), "feedback-meta");
        add(item, "p", report.sources.length ? "Source categories: " + report.sources.map(id => labels[id]).join(", ")
          : "No source category recorded", "feedback-meta");
        const action = add(item, "button", report.status === "open" ? "Mark reviewed" : "Reopen");
        action.type = "button";
        action.setAttribute("aria-label", action.textContent + ": " + reasons[report.reason]);
        action.addEventListener("click", () => {
          const status = report.status === "open" ? "reviewed" : "open";
          const result = store.setStatus(report.id, status);
          if (!result) return;
          refresh(doc);
          filter.focus();
          notice.textContent = (status === "reviewed" ? "Report marked reviewed." : "Report reopened.") +
            (result === "session" ? " Changes are kept for this page session only." : "");
        });
      }
    }
    const cleanup = () => {
      doc.removeEventListener(eventName, onChange);
      doc.defaultView.removeEventListener("storage", onStorage);
      panel.remove();
      mounts.delete(container);
    };
    function onChange() { if (!panel.isConnected) cleanup(); else render(); }
    function onStorage(event) { if (!event.key || event.key === key) onChange(); }
    filter.addEventListener("change", render);
    doc.addEventListener(eventName, onChange);
    doc.defaultView.addEventListener("storage", onStorage);
    mounts.set(container, cleanup);
    render();
    return cleanup;
  }
  const api = {buttonFor, mount};
  root.dpsFeedback = api;
  if (typeof module !== "undefined") module.exports = {...api, makeStore};
})(globalThis);
