// Run from the repository root with node tools/check-connections.cjs.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const context = vm.createContext({ console });
context.window = context;
function run(path) {
  vm.runInContext(fs.readFileSync(path, "utf8"), context, {filename:path});
}
run("assets/course.js");
run("lessons/cases.js");
run("lessons/connections.js");
run("assets/connections.js");
const hub = context.HUB;
const counts = {flow:0, branch:0, formula:0};
const index = fs.readFileSync("index.html", "utf8");
for (const file of ["assets/connections.css", "lessons/connections.js", "assets/connections.js"]) {
  assert(index.includes('"' + file + '"') && index.indexOf(file) < index.indexOf("assets/hub.js"), file);
}
assert.deepEqual(Object.keys(hub.connections).sort(), Array.from(hub.order, l => l.id).sort());
for (const {id} of hub.order) {
  run("lessons/" + id + ".js");
  const {overview, sections} = hub.connections[id];
  const markup = hub.lessons[id].html;
  const topics = Array.from(markup.matchAll(/<section[^>]*data-toc="([^"]+)"/g), m => m[1]);
  assert.deepEqual(topics.slice(-3), ["Key terms","Practice check","Recap"], id);
  assert.deepEqual(Object.keys(sections).sort(), topics.slice(0,-3).sort(), id);
  for (const chart of [overview, ...Object.values(sections)]) {
    const [kind, ...nodes] = chart;
    assert(Object.hasOwn(counts, kind), id);
    counts[kind]++;
    assert(nodes.every(n => typeof n === "string" && n.split("~").every(x => x.trim()) && n.split("~").length <= 2), id);
    if (kind === "formula") {
      assert.equal(nodes.filter(n => n === "=").length, 1, id);
      assert(nodes.every((n,i) => (i%2===1) === ["=","+","−","×","÷"].includes(n)), id);
    }
    const size = kind === "formula" ? (nodes.length + 1) / 2 : nodes.length;
    assert(size >= 3 && size <= 5, id);
    const rendered = hub.maps.diagram(chart);
    assert.equal((rendered.match(/class="cm-node /g) || []).length, size, id);
    assert(rendered.includes("data-say=") && !rendered.includes("undefined"), id);
    assert.equal(hub.maps.diagram(chart), rendered, "Repeated rendering must preserve the source data");
  }
}
console.log(hub.order.length + " lesson maps and " +
  (Object.values(counts).reduce((a,b) => a+b,0)-hub.order.length) + " section summaries", counts);
