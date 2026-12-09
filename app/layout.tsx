import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Header } from "@/components/client";
import { Footer, Fab } from "@/components/server";

export const metadata: Metadata = { title: "Igwe — Front-End Developer", description: "Igwe is a front-end developer building fast, interactive websites with React, Next.js and Three.js. Available for freelance and collaborations." };
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><head>
    <link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
    <link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;400;500&display=swap" rel="stylesheet" /></head>
    <body><Header /><main>{children}</main><Footer /><Fab /></body></html>;
}
