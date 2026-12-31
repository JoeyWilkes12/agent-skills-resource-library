import type { Metadata } from "next";
import guideSource from "../generated/jetbrains-rtk-token-benchmark";
import { parseMarkdownGuide } from "../markdown-guide";
import { MarkdownGuidePage } from "../markdown-guide-page";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const path = `${basePath}/guides/jetbrains-rtk-token-benchmark`;
const guide = parseMarkdownGuide(guideSource);
const description =
  guide.deck ??
  "A reading guide to JetBrains' paired benchmark of rtk command-output compression for coding agents.";

export const metadata: Metadata = {
  title: `${guide.title} | Agent Skills Resource Library`,
  description,
  openGraph: { title: guide.title, description },
  twitter: { card: "summary", title: guide.title, description },
};

export default function JetBrainsRtkTokenBenchmarkPage() {
  return (
    <MarkdownGuidePage
      eyebrow="Guide · JetBrains benchmark"
      guide={guide}
      path={path}
      numbered={false}
      cover={{
        src: "/guides/covers/jetbrains-rtk-token-benchmark.svg",
        alt: "Paper-cut illustration: a wide sheet of text passes by untouched while a thin strip goes through a small green gate, and the receipt beside it grows longer",
      }}
      trustReceipt={{
        sourceClass: "JetBrains benchmark, rtk's reply and six other tests",
        lastVerified: "December 24, 2026",
        interactionMode: "Read and plan",
        effects: "Reading only; the pilot steps run paid model calls on your account",
        outcome: "Judge whether a compression tool can lower your bill",
      }}
    />
  );
}
