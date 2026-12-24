import type { CSSProperties } from "react";
import { barGeometry, checkDiagram, type DiagramTone, type GuideDiagramSpec } from "./guide-diagram-spec";
import { GuideFigure } from "./guide-figure";

// Lists set role="list" because Safari drops list semantics when markers are hidden.
const toneClass = (tone: DiagramTone = "neutral") => `is-${tone}`;

/** Draws the connector between steps; it turns downward on narrow screens. */
function Arrow() {
  return (
    <svg aria-hidden="true" className="guide-diagram-arrow" viewBox="0 0 24 24">
      <path d="M3 12h17M14 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function FlowDiagram({ loop, steps }: Extract<GuideDiagramSpec, { kind: "flow" }>) {
  return (
    <>
      <ol className="guide-diagram-flow" role="list" data-count={steps.length}>
        {steps.map((step, index) => (
          <li key={step.label}>
            <div className={`guide-diagram-node ${toneClass(step.tone)}`}>
              {step.stat ? <span className="guide-diagram-stat">{step.stat}</span> : null}
              <b>{step.label}</b>
              {step.detail ? <span>{step.detail}</span> : null}
            </div>
            {index < steps.length - 1 ? <Arrow /> : null}
          </li>
        ))}
      </ol>
      {loop ? (
        <p className="guide-diagram-loop">
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <path d="M20 5v6a4 4 0 0 1-4 4H5M10 9l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="1.8" />
          </svg>
          {loop}
        </p>
      ) : null}
    </>
  );
}

function DecisionDiagram({ otherwise, questions }: Extract<GuideDiagramSpec, { kind: "decision" }>) {
  return (
    <ol className="guide-diagram-decision" role="list">
      {questions.map((item) => (
        <li key={item.question}>
          <b className="guide-diagram-question">{item.question}</b>
          <span className="guide-diagram-branch">
            <b>{item.exit.when}</b>
            <Arrow />
          </span>
          <span className={`guide-diagram-node ${toneClass(item.exit.tone)}`}>{item.exit.outcome}</span>
          <span className="guide-diagram-continue">
            {item.exit.when === "Yes" ? "No" : "Yes"}, continue
          </span>
        </li>
      ))}
      <li className="guide-diagram-otherwise">
        <span className={`guide-diagram-node ${toneClass(otherwise.tone ?? "ready")}`}>{otherwise.outcome}</span>
      </li>
    </ol>
  );
}

function CompareDiagram({ columns }: Extract<GuideDiagramSpec, { kind: "compare" }>) {
  return (
    <div className="guide-diagram-compare" data-count={columns.length}>
      {columns.map((column) => (
        <div className={`guide-diagram-column ${toneClass(column.tone)}`} key={column.label}>
          <b>{column.label}</b>
          {column.note ? <span>{column.note}</span> : null}
          <ul role="list">
            {column.items.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}

function LayersDiagram({ axis, layers }: Extract<GuideDiagramSpec, { kind: "layers" }>) {
  return (
    <div className="guide-diagram-layers">
      {axis ? <p className="guide-diagram-axis">{axis.from}</p> : null}
      <ol role="list">
        {layers.map((layer) => (
          <li className={`guide-diagram-node ${toneClass(layer.tone)}`} key={layer.label}>
            <b>{layer.label}</b>
            {layer.detail ? <span>{layer.detail}</span> : null}
          </li>
        ))}
      </ol>
      {axis ? <p className="guide-diagram-axis">{axis.to}</p> : null}
    </div>
  );
}

function BarsDiagram({ bars, measure }: Extract<GuideDiagramSpec, { kind: "bars" }>) {
  const geometry = barGeometry(bars);
  return (
    <div className="guide-diagram-bars" style={{ "--zero": `${geometry.zero}%` } as CSSProperties}>
      <p className="guide-diagram-measure">{measure}</p>
      <ul role="list">
        {bars.map((bar, index) => (
          <li key={bar.label}>
            <span className="guide-diagram-bar-label">{bar.label}</span>
            <span aria-hidden="true" className="guide-diagram-track">
              {geometry.bars[index].width > 0 ? (
                <span
                  className={toneClass(bar.tone)}
                  style={{ left: `${geometry.bars[index].left}%`, width: `${geometry.bars[index].width}%` }}
                />
              ) : null}
            </span>
            <b>{bar.display}</b>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ShareDiagram({ parts, whole }: Extract<GuideDiagramSpec, { kind: "share" }>) {
  const total = parts.reduce((sum, part) => sum + part.value, 0);
  return (
    <div className="guide-diagram-share">
      <p className="guide-diagram-measure">{whole}</p>
      <div aria-hidden="true" className="guide-diagram-share-bar">
        {parts.map((part) => (
          <span className={toneClass(part.tone)} key={part.label} style={{ flexGrow: (part.value / total) * 100 }} />
        ))}
      </div>
      <ul role="list">
        {parts.map((part) => (
          <li key={part.label}>
            <span aria-hidden="true" className={`guide-diagram-key ${toneClass(part.tone)}`} />
            <b>{part.display}</b>
            <span>{part.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function DiagramBody({ spec }: { spec: GuideDiagramSpec }) {
  switch (spec.kind) {
    case "flow": return <FlowDiagram {...spec} />;
    case "decision": return <DecisionDiagram {...spec} />;
    case "compare": return <CompareDiagram {...spec} />;
    case "layers": return <LayersDiagram {...spec} />;
    case "bars": return <BarsDiagram {...spec} />;
    case "share": return <ShareDiagram {...spec} />;
  }
}

/**
 * Renders a diagram from data with real text and list semantics, so it follows
 * the theme, reflows on small screens, and needs no separate text alternative.
 */
export function GuideDiagram({ spec }: { spec: GuideDiagramSpec }) {
  checkDiagram(spec);
  return (
    <GuideFigure caption={spec.caption} className={`guide-diagram guide-diagram-${spec.kind}-figure`} source={spec.source}>
      <div className="guide-diagram-surface" data-guide-diagram={spec.kind}>
        <p className="guide-diagram-title">{spec.title}</p>
        <DiagramBody spec={spec} />
      </div>
    </GuideFigure>
  );
}
