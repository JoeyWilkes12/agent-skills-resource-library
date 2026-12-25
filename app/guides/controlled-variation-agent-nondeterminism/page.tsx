import type { Metadata } from "next";
import guideSource from "../generated/controlled-variation-agent-nondeterminism";
import { parseMarkdownGuide } from "../markdown-guide";
import { MarkdownGuidePage } from "../markdown-guide-page";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const path = `${basePath}/guides/controlled-variation-agent-nondeterminism`;
const guide = parseMarkdownGuide(guideSource);
const description =
  guide.deck ??
  "How to decide which steps of an agent workflow may vary and which need a check outside the model.";

export const metadata: Metadata = {
  title: `${guide.title} | Agent Skills Resource Library`,
  description,
  openGraph: { title: guide.title, description },
  twitter: { card: "summary", title: guide.title, description },
};

export default function ControlledVariationAgentNondeterminismGuidePage() {
  return (
    <MarkdownGuidePage
      eyebrow="Guide · Agentic systems"
      guide={guide}
      path={path}
      numbered={false}
      cover={{
        src: "/guides/covers/controlled-variation-agent-nondeterminism.svg",
        alt: "Paper-cut illustration: one path enters from the left and fans into four, and two paper guard rails keep them all in bounds",
      }}
      trustReceipt={{
        sourceClass: "Papers and vendor guidance, with this library's synthesis",
        lastVerified: "December 22, 2026",
        interactionMode: "Read and plan",
        effects: "Reading only; repeated test runs use paid model calls",
        outcome: "Decide which steps need a check outside the model",
      }}
    />
  );
}
