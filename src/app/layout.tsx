import type { Metadata, Viewport } from "next";
import { Fahkwang, Sarabun } from "next/font/google";
import "./globals.css";

// `subsets` only picks which files are preloaded. The Thai glyphs of both
// families are still bundled and load on demand as soon as Thai text appears.
const display = Fahkwang({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-display",
});

const body = Sarabun({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "DNRatthee",
  description: "DNRatthee's personal website",
  applicationName: "DNRatthee",
  authors: {
    name: "Ratthee Jarathbenjawong",
    url: "https://github.com/dnratthee/",
  },
  keywords: [
    "DNRatthee",
    "Ratthee Jarathbenjawong",
    "Personal website",
    "Web developer",
    "Full stack developer",
  ],
  icons: ["favicon.ico"],
};

export const viewport: Viewport = {
  themeColor: "#00cc99",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="bg-ground font-body text-ink">{children}</body>
    </html>
  );
}
