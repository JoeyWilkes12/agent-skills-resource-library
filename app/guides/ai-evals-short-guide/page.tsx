import type { Metadata } from "next";
import guideSource from "../generated/ai-evals-short-guide";
import { parseMarkdownGuide } from "../markdown-guide";
import { MarkdownGuidePage } from "../markdown-guide-page";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const path = `${basePath}/guides/ai-evals-short-guide`;
const guide = parseMarkdownGuide(guideSource);
const description =
  "Read 20 to 50 outputs, turn the failures into checks, then pick the evals skill that fits and see what a security review of all nine found.";

export const metadata: Metadata = {
  title: `${guide.title} | Agent Skills Resource Library`,
  description,
  openGraph: { title: guide.title, description },
  twitter: { card: "summary", title: guide.title, description },
};

export default function AiEvalsShortGuidePage() {
  return (
    <MarkdownGuidePage
      eyebrow="Guide · AI evaluations"
      guide={guide}
      path={path}
      numbered={false}
      download={{
        href: "/guides/ai-evals-short-guide.md",
        filename: "ai-evals-short-guide.md",
      }}
      cover={{
        src: "/guides/covers/ai-evals-short-guide.svg",
        alt: "Paper-cut illustration: three paper strips of different lengths, one marked with a coral tick, lie above a green ruler",
      }}
      trustReceipt={{
        sourceClass: "Authors' FAQ, article and code, plus this library's review",
        lastVerified: "December 24, 2026; security review from September 30, 2026",
        interactionMode: "Read and choose",
        effects: "The skills can read traces, write files and use network services",
        outcome: "Run a first review session, then choose a skill if you want one",
      }}
    />
  );
}
