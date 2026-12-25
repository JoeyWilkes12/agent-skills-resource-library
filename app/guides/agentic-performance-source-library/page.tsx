import type { Metadata } from "next";
import guideSource from "../generated/agentic-performance-source-library";
import { parseMarkdownGuide } from "../markdown-guide";
import { MarkdownGuidePage } from "../markdown-guide-page";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const path = `${basePath}/guides/agentic-performance-source-library`;
const guide = parseMarkdownGuide(guideSource);
const description =
  guide.deck ??
  "An annotated list of sources on what makes AI agents work well, with a note on what to open each one for.";

export const metadata: Metadata = {
  title: `${guide.title} | Agent Skills Resource Library`,
  description,
  openGraph: { title: guide.title, description },
  twitter: { card: "summary", title: guide.title, description },
};

export default function AgenticPerformanceSourceLibraryPage() {
  return (
    <MarkdownGuidePage
      eyebrow="Guide · Source library"
      guide={guide}
      path={path}
      numbered={false}
      cover={{
        src: "/guides/covers/agentic-performance-source-library.svg",
        alt: "Paper-cut illustration: an open card-index drawer packed with cream cards, with three green and white cards pulled up above the rest",
      }}
      trustReceipt={{
        sourceClass: "Specifications, vendor documentation, papers and essays",
        lastVerified: "December 22, 2026",
        interactionMode: "Read",
        effects: "Reading only",
        outcome: "Find a source that can support your claim",
      }}
    />
  );
}
