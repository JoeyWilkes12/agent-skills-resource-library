import type { Metadata } from "next";
import guideSource from "../generated/ming-design-layer-and-editable-design";
import { parseMarkdownGuide } from "../markdown-guide";
import { MarkdownGuidePage } from "../markdown-guide-page";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const path = `${basePath}/guides/ming-design-layer-and-editable-design`;
const guide = parseMarkdownGuide(guideSource);
const description =
  guide.deck ??
  "When splitting an image into layers is enough, when text and controls must be rebuilt, and why two skills that do the rebuilding are still on hold.";

export const metadata: Metadata = {
  title: `${guide.title} | Agent Skills Resource Library`,
  description,
  openGraph: { title: guide.title, description },
  twitter: { card: "summary", title: guide.title, description },
};

export default function MingDesignLayerAndEditableDesignPage() {
  return (
    <MarkdownGuidePage
      eyebrow="Guide · Editable design"
      guide={guide}
      path={path}
      numbered={false}
      cover={{
        src: "/guides/covers/ming-design-layer-and-editable-design.svg",
        alt: "Paper-cut illustration: a flat poster separates into four floating sheets, with lines of text at the front, artwork and an empty frame behind it, and a plain background at the back",
      }}
      trustReceipt={{
        sourceClass: "Primary sources + this library's code review",
        lastVerified: "December 22, 2026 (skill review: September 30, 2026)",
        interactionMode: "Read and compare",
        effects: "Optional use uploads images, uses API credentials, and writes files",
        outcome: "Pick a route, and know what to fix before using the skills",
      }}
    />
  );
}
