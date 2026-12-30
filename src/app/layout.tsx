import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const text = localFont({
  src: [
    { path: "./fonts/SchibstedGrotesk.woff2", style: "normal" },
    { path: "./fonts/SchibstedGrotesk-Italic.woff2", style: "italic" },
  ],
  variable: "--font-text",
  weight: "400 900",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://juliansibbing.de"),
  title: { default: "Julian Sibbing", template: "%s, Julian Sibbing" },
  description: "Julian Sibbing builds software and writes something every second Sunday.",
  alternates: { types: { "application/rss+xml": "/feed.xml" } },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={text.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
