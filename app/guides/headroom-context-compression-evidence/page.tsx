import type { Metadata } from "next";
import guideSource from "../generated/headroom-context-compression-evidence";
import { parseMarkdownGuide } from "../markdown-guide";
import { MarkdownGuidePage } from "../markdown-guide-page";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const path = `${basePath}/guides/headroom-context-compression-evidence`;
const guide = parseMarkdownGuide(guideSource);
const description =
  guide.deck ??
  "What independent tests found about Headroom's effect on coding-agent costs, and what our security scan found.";

export const metadata: Metadata = {
  title: `${guide.title} | Agent Skills Resource Library`,
  description,
  openGraph: { title: guide.title, description },
  twitter: { card: "summary", title: guide.title, description },
};

export default function HeadroomContextCompressionEvidencePage() {
  return (
    <MarkdownGuidePage
      eyebrow="Guide · Cost and security evidence"
      guide={guide}
      path={path}
      numbered={false}
      cover={{
        src: "/guides/covers/headroom-context-compression-evidence.svg",
        alt: "Paper-cut illustration: an open green suitcase packed with neatly pressed paper layers, with one long sheet sticking out over the side",
      }}
      trustReceipt={{
        sourceClass: "Outside benchmarks, publisher docs and our own scan",
        lastVerified: "December 22, 2026 (scan from September 25)",
        interactionMode: "Read and plan",
        effects: "Reading only. We didn't install Headroom",
        outcome: "Decide whether a Headroom trial is worth running",
      }}
    />
  );
}
