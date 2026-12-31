import type { Metadata } from "next";
import { GuidesHome } from "./guides-home";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

// The guides are the home page now. Links to /guides keep working, and the
// canonical address tells search engines that the two pages are one.
export const metadata: Metadata = {
  title: "Guides | Agent Skills Resource Library",
  alternates: { canonical: `${basePath}/` },
};

export default function GuidesPage() {
  return <GuidesHome />;
}
