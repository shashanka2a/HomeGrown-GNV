import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Homegrown Podcast GNV",
  description: "Authentic conversations from Gainesville: local stories, local voices.",
  openGraph: {
    title: "Homegrown Podcast GNV",
    description: "Authentic conversations from Gainesville: local stories, local voices.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Homegrown Podcast GNV",
    description: "Authentic conversations from Gainesville: local stories, local voices.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
