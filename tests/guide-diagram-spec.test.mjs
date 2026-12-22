import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import test from "node:test";
import { barGeometry, checkDiagram, parseDiagram } from "../app/guides/guide-diagram-spec.js";

const base = { title: "Where the tokens go", caption: "Most input is re-read from cache." };
const flow = { ...base, kind: "flow", steps: [{ label: "Scan" }, { label: "Review", tone: "review" }] };

test("accepts one valid example of every diagram kind", () => {
  const examples = [
    flow,
    { ...base, kind: "decision", questions: [{ question: "Reused?", exit: { when: "No", outcome: "Write a prompt" } }], otherwise: { outcome: "Write a skill" } },
    { ...base, kind: "compare", columns: [{ label: "Prompt", items: ["Fast"] }, { label: "Skill", items: ["Reusable"] }] },
    { ...base, kind: "layers", layers: [{ label: "Skill" }, { label: "Model" }] },
    { ...base, kind: "bars", measure: "Cost change", bars: [{ label: "A", value: 1, display: "+1%" }, { label: "B", value: -2, display: "-2%" }] },
    { ...base, kind: "share", whole: "Input tokens", parts: [{ label: "Cache", value: 80, display: "80%" }, { label: "New", value: 20, display: "20%" }] },
  ];
  for (const spec of examples) assert.equal(checkDiagram(spec), spec);
});

test("rejects incomplete diagrams with an error that names them", () => {
  const cases = [
    [{ ...flow, caption: "" }, /"Where the tokens go": add a caption/],
    [{ ...flow, title: undefined }, /without a title/],
    [{ ...flow, kind: "pie" }, /unknown kind "pie"/],
    [{ ...flow, kind: ["flow"] }, /unknown kind/],
    [{ ...flow, kind: "toString" }, /unknown kind/],
    [{ ...flow, loop: {} }, /loop needs to be a sentence/],
    [{ ...flow, steps: [{ label: "Scan" }, null] }, /"Where the tokens go": steps item 2 is incomplete/],
    [{ ...flow, steps: [{ label: "Scan" }, { label: "Go", detail: 3 }] }, /steps item 2 is incomplete/],
    [{ ...base, kind: "layers", layers: [{ label: "Skill" }, { label: "Model" }], axis: { from: "Start" } }, /axis needs both/],
    [{ ...base, kind: "decision", questions: [{ question: "Reused?", exit: { when: "No", outcome: "Stop" } }], otherwise: { outcome: "Go", tone: "purple" } }, /unknown tone "purple"/],
    [{ ...flow, steps: [{ label: "Only one" }] }, /flow needs 2 to 6 steps/],
    [{ ...flow, steps: [{ label: "Scan" }, { detail: "no label" }] }, /steps item 2 is incomplete/],
    [{ ...flow, steps: [{ label: "Scan" }, { label: "Go", tone: "purple" }] }, /unknown tone "purple"/],
    [{ ...flow, source: { label: "Docs" } }, /source needs both/],
    [{ ...base, kind: "decision", questions: [{ question: "Reused?", exit: { when: "Maybe", outcome: "Wait" } }], otherwise: { outcome: "Go" } }, /questions item 1/],
    [{ ...base, kind: "decision", questions: [{ question: "Reused?", exit: { when: "No", outcome: "Stop" } }] }, /otherwise outcome/],
    [{ ...base, kind: "bars", bars: [{ label: "A", value: 1, display: "1" }, { label: "B", value: 2, display: "2" }] }, /measure/],
    [{ ...base, kind: "share", parts: [{ label: "A", value: 1, display: "1" }, { label: "B", value: 2, display: "2" }] }, /whole/],
  ];
  for (const [spec, message] of cases) assert.throws(() => checkDiagram(spec), message);
});

test("reports broken JSON instead of rendering nothing", () => {
  assert.throws(() => parseDiagram("{ kind: flow }"), /not valid JSON/);
  assert.deepEqual(parseDiagram(JSON.stringify(flow)), flow);
});

test("bars share one scale that includes zero", () => {
  const increases = barGeometry([{ value: 50 }, { value: 100 }]);
  assert.equal(increases.zero, 0);
  assert.deepEqual(increases.bars, [{ left: 0, width: 50 }, { left: 0, width: 100 }]);

  const mixed = barGeometry([{ value: -25 }, { value: 75 }]);
  assert.equal(mixed.zero, 25);
  assert.deepEqual(mixed.bars, [{ left: 0, width: 25 }, { left: 25, width: 75 }]);

  assert.deepEqual(barGeometry([{ value: 0 }]).bars, [{ left: 0, width: 0 }]);
  assert.deepEqual(barGeometry([{ from: 20, value: 60 }, { value: 100 }]).bars[0], { left: 20, width: 40 });
});

test("cover illustrations are self-contained and carry no text", async () => {
  const folder = new URL("../public/guides/covers/", import.meta.url);
  for (const name of await readdir(folder)) {
    assert.match(name, /^[a-z0-9-]+\.svg$/);
    const svg = await readFile(new URL(name, folder), "utf8");
    assert.match(svg, /viewBox="0 0 480 480"/, `${name} needs the shared 480 by 480 canvas`);
    assert.doesNotMatch(svg, /<(?:text|script|image|foreignObject)\b/i, `${name} must be plain shapes`);
    assert.doesNotMatch(svg, /(?:href|src)\s*=\s*"(?!#)/i, `${name} must not load other files`);
  }
});
