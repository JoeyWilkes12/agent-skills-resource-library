/**
 * Validation for Guide diagrams.
 *
 * Diagrams are authored as data, in a `diagram` code fence in Markdown or as a
 * typed prop in TSX. A mistake should stop the build with a message that names
 * the diagram, so a guide never ships with a half-drawn figure.
 */
export const DIAGRAM_TONES = ["neutral", "accent", "ready", "review", "stop"];

const LIST_LIMITS = {
  flow: ["steps", 2, 6],
  decision: ["questions", 1, 6],
  compare: ["columns", 2, 4],
  layers: ["layers", 2, 7],
  bars: ["bars", 2, 8],
  share: ["parts", 2, 5],
};

const isText = (value) => typeof value === "string" && value.trim().length > 0;
const isNumber = (value) => typeof value === "number" && Number.isFinite(value);
const isOptionalText = (value) => value === undefined || isText(value);

const ITEM_CHECKS = {
  flow: (step) => isText(step.label) && isOptionalText(step.detail) && isOptionalText(step.stat),
  decision: (item) =>
    isText(item.question) &&
    ["Yes", "No"].includes(item.exit?.when) &&
    isText(item.exit?.outcome),
  compare: (column) =>
    isText(column.label) &&
    isOptionalText(column.note) &&
    Array.isArray(column.items) &&
    column.items.length > 0 &&
    column.items.every(isText),
  layers: (layer) => isText(layer.label) && isOptionalText(layer.detail),
  bars: (bar) =>
    isText(bar.label) && isText(bar.display) && isNumber(bar.value) && (bar.from === undefined || isNumber(bar.from)),
  share: (part) => isText(part.label) && isText(part.display) && isNumber(part.value) && part.value > 0,
};

/** Returns the spec unchanged when valid; otherwise throws a readable error. */
export function checkDiagram(spec) {
  const name = isText(spec?.title) ? `"${spec.title}"` : "without a title";
  const fail = (reason) => {
    throw new Error(`Guide diagram ${name}: ${reason}`);
  };

  if (!isText(spec?.title)) fail("add a title that states what the diagram shows");
  if (!isText(spec.caption)) fail("add a caption that states the takeaway");
  if (spec.source && (!isText(spec.source.label) || !isText(spec.source.href))) {
    fail("source needs both a label and an href");
  }

  if (typeof spec.kind !== "string" || !Object.hasOwn(LIST_LIMITS, spec.kind)) {
    fail(`unknown kind "${spec.kind}"; use ${Object.keys(LIST_LIMITS).join(", ")}`);
  }
  const checkTone = (tone) => {
    if (tone !== undefined && !DIAGRAM_TONES.includes(tone)) {
      fail(`unknown tone "${tone}"; use ${DIAGRAM_TONES.join(", ")}`);
    }
  };

  const [key, minimum, maximum] = LIST_LIMITS[spec.kind];
  const items = spec[key];
  if (!Array.isArray(items) || items.length < minimum || items.length > maximum) {
    fail(`${spec.kind} needs ${minimum} to ${maximum} ${key}`);
  }
  items.forEach((item, index) => {
    if (!item || !ITEM_CHECKS[spec.kind](item)) fail(`${key} item ${index + 1} is incomplete`);
    checkTone(item.tone);
    checkTone(item.exit?.tone);
  });

  if (spec.kind === "flow" && !isOptionalText(spec.loop)) {
    fail("loop needs to be a sentence");
  }
  if (spec.kind === "layers" && spec.axis !== undefined && !(isText(spec.axis?.from) && isText(spec.axis?.to))) {
    fail("axis needs both a from and a to label");
  }
  if (spec.kind === "decision") {
    if (!isText(spec.otherwise?.outcome)) {
      fail("decision needs an otherwise outcome for readers who pass every question");
    }
    checkTone(spec.otherwise.tone);
  }
  if (spec.kind === "bars" && !isText(spec.measure)) {
    fail("bars needs a measure naming the one quantity every bar shares");
  }
  if (spec.kind === "share" && !isText(spec.whole)) {
    fail("share needs a whole naming what the parts add up to");
  }
  return spec;
}

/** Parses the JSON body of a `diagram` fence. */
export function parseDiagram(text) {
  let spec;
  try {
    spec = JSON.parse(text);
  } catch (error) {
    throw new Error(`Guide diagram is not valid JSON (${error.message}): ${text.slice(0, 80)}`);
  }
  return checkDiagram(spec);
}

/**
 * Places a bar on a shared scale that always includes zero, so lengths stay
 * comparable and a decrease extends left of the baseline.
 */
export function barGeometry(bars) {
  const ends = bars.flatMap((bar) => [bar.value, bar.from ?? 0]);
  const minimum = Math.min(0, ...ends);
  const maximum = Math.max(0, ...ends);
  const span = maximum - minimum || 1;
  const percent = (value) => ((value - minimum) / span) * 100;
  return {
    zero: percent(0),
    bars: bars.map((bar) => {
      const start = percent(Math.min(bar.value, bar.from ?? 0));
      const end = percent(Math.max(bar.value, bar.from ?? 0));
      return { left: start, width: end - start };
    }),
  };
}
