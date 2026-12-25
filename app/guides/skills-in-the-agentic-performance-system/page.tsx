import type { Metadata } from "next";
import guideSource from "../generated/skills-in-the-agentic-performance-system";
import { parseMarkdownGuide } from "../markdown-guide";
import { MarkdownGuidePage } from "../markdown-guide-page";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const path = `${basePath}/guides/skills-in-the-agentic-performance-system`;
const guide = parseMarkdownGuide(guideSource);
const description =
  guide.deck ?? "Seven levers that shape how well an agent skill works, and which one to check first when it fails.";

export const metadata: Metadata = {
  title: `${guide.title} | Agent Skills Resource Library`,
  description,
  openGraph: { title: guide.title, description },
  twitter: { card: "summary", title: guide.title, description },
};

export default function SkillsInTheAgenticPerformanceSystemPage() {
  return (
    <MarkdownGuidePage
      eyebrow="Guide · Agentic systems"
      guide={guide}
      path={path}
      numbered={false}
      cover={{
        src: "/guides/covers/skills-in-the-agentic-performance-system.svg",
        alt: "Paper-cut illustration: seven curved paper pieces form a wheel around a coral disc inside a green ring, and one mint piece with lines of writing is sliding into its place",
      }}
      trustReceipt={{
        sourceClass: "This library's framework, with linked primary sources",
        lastVerified: "December 22, 2026",
        interactionMode: "Read and plan",
        effects: "Reading only; the tests it suggests run model calls on your account",
        outcome: "Find which part of an agent setup to fix first",
      }}
    />
  );
}
