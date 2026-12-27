import type { Metadata } from "next";
// import localFont from "next/font/local";
import "./globals.css";
import TransitionShell from "./components/TransitionShell";

// Inter (kept for reference — now using neue-haas-unica via Typekit)
// const inter = localFont({
//   src: [
//     { path: "./fonts/InterVariable.woff2", style: "normal" },
//     { path: "./fonts/InterVariable-Italic.woff2", style: "italic" },
//   ],
//   variable: "--font-inter",
// });

export const metadata: Metadata = {
  title: "Kat Spatharou",
  description: "Product designer",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://use.typekit.net/jtx0dzx.css" />
      </head>
      <body>
        <TransitionShell>{children}</TransitionShell>
      </body>
    </html>
  );
}
