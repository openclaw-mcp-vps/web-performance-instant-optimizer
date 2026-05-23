import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "InstantOpt — One-click website speed optimization",
  description: "Automatically optimizes websites for instant loading. Add one script tag and let InstantOpt handle intelligent prefetching, image optimization, and caching."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="695ea93d-5517-4613-9139-e1d6925df3b7"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
