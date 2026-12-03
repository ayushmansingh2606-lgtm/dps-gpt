const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const {spawnSync} = require("node:child_process");
const {makeStore} = require("../dist/feedback.js");

let json;
const storage = {getItem: () => json, setItem: (_, value) => { json = value; }};
const store = makeStore(() => storage);
assert.equal(store.report("public", ["Admissions overview"], "example@example.org"), null);
assert.equal(store.report("public", ["Admissions overview", "admissions", "School timings by class",
  "student@example.org", {name: "Anita"}, "https://private.example.org/record/99"], "outdated"), "browser");
const reloaded = makeStore(() => storage);
const [row] = reloaded.list();
assert.deepEqual({...row, id: null}, {id: null, reason: "outdated", status: "open", kind: "public", sources: ["admissions", "timings"]});
assert.doesNotMatch(json, /student|anita|private|timings by class|admissions overview/i);
assert.equal(reloaded.setStatus("nonexistent", "reviewed"), null);
assert.equal(reloaded.setStatus(row.id, "custom status"), null);
assert.equal(reloaded.setStatus(row.id, "reviewed"), "browser");
assert.equal(store.list()[0].status, "reviewed");
assert.equal(reloaded.setStatus(row.id, "open"), "browser");
assert.equal(store.list()[0].status, "open");
const cloned = store.list();
cloned[0].sources.length = 0;
assert.deepEqual(store.list()[0].sources, ["admissions", "timings"]);
for (let i = 0; i < 110; i++) store.report("bad input", ["demo data"], "incorrect");
assert.equal(store.list().length, 100);
assert.equal(store.list()[0].kind, "fictional");
assert.deepEqual(store.list()[0].sources, ["demo"]);
assert.equal(store.list().some(record => record.id === row.id), false);
const noStorage = makeStore(() => { throw Error("blocked"); });
assert.equal(noStorage.report("fictional", [], "unclear"), "session");
assert.equal(noStorage.setStatus(noStorage.list()[0].id, "reviewed"), "session");
assert.equal(noStorage.list()[0].status, "reviewed");
const corrupted = makeStore(() => ({getItem: () => '[{"id":"test","reason":"incorrect","kind":"public","status":"open","sources":["contact","evil","__proto__"],"prompt":"private text"}]'}));
assert.deepEqual(corrupted.list(), [{id:"test",reason:"incorrect",kind:"public",status:"open",sources:["contact"]}]);
console.log("Feedback store: enums, privacy, filters' status inputs, rehydration, retention and storage fallback passed.");

if (process.env.CHROMIUM_BIN) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "dps-feedback-"));
  try {
    fs.copyFileSync(path.join(__dirname, "../dist/feedback.js"), path.join(dir, "feedback.js"));
    fs.writeFileSync(path.join(dir, "index.html"), `<!doctype html><title>Feedback smoke test</title>
    <main id="answer"></main><aside id="review"></aside><script src="feedback.js"></script>
    <script>
      const check = (ok, step) => { if (!ok) throw Error(step); };
      try {
        const a = document.querySelector("#answer"), b = document.querySelector("#review");
        const control = dpsFeedback.buttonFor(a,{kind:"public",sources:["Admissions overview","PRIVATE-CUSTOM-LABEL"]});
        const cleanup = dpsFeedback.mount(b);
        check(b.textContent.includes("No reports for this filter"), "empty state");
        control.querySelector("summary").click();
        control.querySelector("select").value = "outdated";
        const submit = control.querySelector("button");
        submit.click();
        check(control.textContent.includes("Report saved in this browser."), "save notification");
        check(b.textContent.includes("Source categories: Admissions"), "safe category");
        check(!JSON.stringify(localStorage).includes("PRIVATE-CUSTOM-LABEL"), "raw source was persisted");
        submit.click();
        check(b.querySelectorAll(".feedback-item").length === 1, "duplicate report");
        b.querySelector(".feedback-item button").click();
        check(b.textContent.includes("No reports for this filter"), "open reports filter");
        const filter = b.querySelector("select");
        filter.value = "reviewed";
        filter.dispatchEvent(new Event("change"));
        check(b.querySelector(".feedback-item button")?.textContent === "Reopen", "reviewed reports filter");
        b.querySelector(".feedback-item button").click();
        filter.value = "all";
        filter.dispatchEvent(new Event("change"));
        check(b.querySelector(".feedback-item button")?.textContent === "Mark reviewed", "reopened report");
        cleanup();
        check(!b.querySelector(".feedback-review"), "cleanup");
        dpsFeedback.mount(b);
        check(b.querySelector(".feedback-item button")?.textContent === "Mark reviewed", "reports restored");
        document.body.dataset.test = "passed";
      } catch (error) { document.body.dataset.test = "failed: " + error.message; }
    </script>`);
    const result = spawnSync(process.env.CHROMIUM_BIN, ["--headless", "--no-sandbox", "--disable-dev-shm-usage",
      "--disable-background-networking", "--user-data-dir=" + path.join(dir, "profile"),
      "--dump-dom", "file://" + path.join(dir, "index.html")], {encoding:"utf8",timeout:15_000});
    assert.equal(result.status, 0, result.error?.message || result.stderr);
    assert.match(result.stdout, /<body data-test="passed">/);
    console.log("Feedback UI: report, notification, dedup, staff filters, review/reopen, and restored state passed in Chromium.");
  } finally { fs.rmSync(dir, {recursive: true, force: true}); }
}
