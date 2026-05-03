import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Course Engagement Heatmap Tracker",
  description: "See exactly where students drop off in your video courses. Identify engagement problems and fix them fast."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="3e6bfe1f-6f21-49bc-a78c-24da68c103c4"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
