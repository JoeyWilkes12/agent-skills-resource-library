import type { Metadata } from "next";
import guideSource from "../generated/jetbrains-caveman-token-benchmark";
import { parseMarkdownGuide } from "../markdown-guide";
import { MarkdownGuidePage } from "../markdown-guide-page";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const path = `${basePath}/guides/jetbrains-caveman-token-benchmark`;
const guide = parseMarkdownGuide(guideSource);
const description =
  guide.deck ??
  "What JetBrains measured when it forced the Caveman style skill on for 82 paired coding tasks.";

export const metadata: Metadata = {
  title: `${guide.title} | Agent Skills Resource Library`,
  description,
  openGraph: { title: guide.title, description },
  twitter: { card: "summary", title: guide.title, description },
};

export default function JetBrainsCavemanTokenBenchmarkPage() {
  return (
    <MarkdownGuidePage
      eyebrow="Guide · JetBrains benchmark"
      guide={guide}
      path={path}
      numbered={false}
      cover={{
        src: "/guides/covers/jetbrains-caveman-token-benchmark.svg",
        alt: "Paper-cut illustration: a stone axe shaves one thin slice off the edge of a large speech bubble, leaving the lines of code inside it whole",
      }}
      trustReceipt={{
        sourceClass: "JetBrains benchmark, summarized by this library",
        lastVerified: "December 22, 2026",
        interactionMode: "Read and plan",
        effects: "Reading only; a pilot runs paid model calls on your account",
        outcome: "Decide whether a terse style skill is worth turning on",
      }}
    />
  );
}
