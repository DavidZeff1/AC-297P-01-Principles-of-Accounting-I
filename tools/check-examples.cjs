// Run with node tools/check-examples.cjs from the course root. No packages required.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const ctx = vm.createContext({ console });
ctx.window = ctx;
function run(file) {
  vm.runInContext(fs.readFileSync(file, "utf8"), ctx, {filename: file});
}
run("assets/course.js");
run("lessons/cases.js");
const hub = ctx.HUB;
for (const lesson of hub.order) run("lessons/" + lesson.id + ".js");
run("lessons/examples.js");
run("assets/guides.js");
const index = fs.readFileSync("index.html", "utf8");
for (const file of ["assets/guides.css", "assets/guides.js", "lessons/examples.js"]) {
  assert(index.includes('"' + file + '"') && index.indexOf(file) < index.indexOf("assets/hub.js"), file);
}
const expected = hub.order.map(l => l.id).filter(id => id !== "5-5");
assert.deepEqual(Object.keys(hub.examples).sort(), Array.from(expected).sort());
assert(hub.lessons["5-5"].sorters.bill);
const titles = new Set();
let split = 0, entries = 0;
for (const [id, example] of Object.entries(hub.examples)) {
  const {title, scene, why, rows, kind, check} = example;
  assert(hub.lessons[id] && title && scene && why && check.question && check.feedback, id);
  assert(!titles.has(title), id);
  titles.add(title);
  assert.equal(rows.length, {flow:3, time:3, split:3, entry:2, compare:2, t:1}[kind], id);
  assert.equal(new Set(check.choices).size, 2, id);
  assert([0, 1].includes(check.answer) && check.choices[check.answer], id);
  if (kind === "split") {
    assert.equal(rows[0][1], rows[1][1] + rows[2][1], id);
    split++;
  }
  if (kind === "entry") {
    assert.equal(rows[0][1], rows[1][1], id);
    entries++;
  }
  const html = hub.guides.render(example);
  assert(!/NaN|undefined/.test(html), id);
  assert.equal((html.match(/class="opt"/g) || []).length, 2, id);
  assert(html.includes('data-toc="Worked example"'), id);
}
console.log(titles.size + " examples, " + split + " totals and " + entries + " journal entries checked.");
