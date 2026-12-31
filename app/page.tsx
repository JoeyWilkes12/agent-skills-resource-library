import type { Metadata } from "next";
import { GuidesHome } from "./guides/guides-home";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = { alternates: { canonical: `${basePath}/` } };

// The resource library lived at this address until December 2026. Shared links to
// its filters, its sort order, or #library still arrive here, so send them on.
const forwardOldLibraryLinks = `(function(){function forward(){var p=new URLSearchParams(location.search);if(location.hash==="#library"||["sort","intent","topic","resource_type","publisher","level"].some(function(k){return p.has(k)}))location.replace(${JSON.stringify(`${basePath}/library/`)}+location.search)}forward();addEventListener("hashchange",forward)})()`;

export default function HomePage() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: forwardOldLibraryLinks }} />
      <GuidesHome />
    </>
  );
}
