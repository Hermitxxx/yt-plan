import "./globals.css"; // first: declares the cascade-layer order

import AppFrame from "@/components/workspace/AppFrame";
import { loadNavTree } from "@/lib/bases/summary";
import { SpeedInsights } from "@vercel/speed-insights/next";

// Every page reads its tab from the URL, so pages render per request.
export const dynamic = "force-dynamic";

export const metadata = {
  title: "YT Plan | Topic workspace",
  description: "The team's topic workspace for the five Xpro IT YouTube channels",
};

export default async function RootLayout({ children }) {
  const nav = await loadNavTree();
  return (
    <html lang="en">
      <body>
        <AppFrame nav={nav}>{children}</AppFrame>
        <SpeedInsights />
      </body>
    </html>
  );
}
