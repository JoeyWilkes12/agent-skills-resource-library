export type DiagramTone = "neutral" | "accent" | "ready" | "review" | "stop";

type DiagramBase = {
  /** States what the diagram shows. Rendered as its heading. */
  title: string;
  /** States the takeaway and any limit. Rendered as the figcaption. */
  caption: string;
  source?: { label: string; href: string };
};

export type GuideDiagramSpec = DiagramBase &
  (
    | {
        kind: "flow";
        steps: { label: string; detail?: string; stat?: string; tone?: DiagramTone }[];
        /** Describes the path from the last step back to the first. */
        loop?: string;
      }
    | {
        kind: "decision";
        questions: {
          question: string;
          exit: { when: "Yes" | "No"; outcome: string; tone?: DiagramTone };
        }[];
        otherwise: { outcome: string; tone?: DiagramTone };
      }
    | {
        kind: "compare";
        columns: { label: string; note?: string; items: string[]; tone?: DiagramTone }[];
      }
    | {
        kind: "layers";
        layers: { label: string; detail?: string; tone?: DiagramTone }[];
        /** Names what changes from the first layer to the last. */
        axis?: { from: string; to: string };
      }
    | {
        kind: "bars";
        /** Names the one quantity every bar shares, including its unit. */
        measure: string;
        bars: { label: string; value: number; from?: number; display: string; tone?: DiagramTone }[];
      }
    | {
        kind: "share";
        /** Names what the parts add up to. */
        whole: string;
        parts: { label: string; value: number; display: string; tone?: DiagramTone }[];
      }
  );

export const DIAGRAM_TONES: readonly DiagramTone[];
export function checkDiagram(spec: GuideDiagramSpec): GuideDiagramSpec;
export function parseDiagram(text: string): GuideDiagramSpec;
export function barGeometry(bars: readonly { value: number; from?: number }[]): {
  zero: number;
  bars: { left: number; width: number }[];
};
