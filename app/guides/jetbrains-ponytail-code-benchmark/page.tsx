import type { Metadata } from "next";
import guideSource from "../generated/jetbrains-ponytail-code-benchmark";
import { parseMarkdownGuide } from "../markdown-guide";
import { MarkdownGuidePage } from "../markdown-guide-page";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const path = `${basePath}/guides/jetbrains-ponytail-code-benchmark`;
const guide = parseMarkdownGuide(guideSource);
const description =
  guide.deck ??
  "What JetBrains and a later rerun measured when Ponytail told a coding agent to write less code.";

export const metadata: Metadata = {
  title: `${guide.title} | Agent Skills Resource Library`,
  description,
  openGraph: { title: guide.title, description },
  twitter: { card: "summary", title: guide.title, description },
};

export default function JetBrainsPonytailCodeBenchmarkPage() {
  return (
    <MarkdownGuidePage
      eyebrow="Guide · JetBrains benchmark"
      guide={guide}
      path={path}
      numbered={false}
      cover={{
        src: "/guides/covers/jetbrains-ponytail-code-benchmark.svg",
        alt: "Paper-cut illustration: a long ribbon of code, tied near the top like a ponytail, with a pair of scissors taking off its tail",
      }}
      trustReceipt={{
        sourceClass: "JetBrains and Upstash tests, summarized by this library",
        lastVerified: "December 22, 2026",
        interactionMode: "Read and plan",
        effects: "Reading only; the plugin itself runs hooks on your machine",
        outcome: "Decide whether your agents over-build enough to try it",
      }}
    />
  );
}
