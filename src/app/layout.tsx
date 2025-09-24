import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://homegrown-gnv.example.com"),
  title: {
    default: "Homegrown Podcast GNV",
    template: "%s | Homegrown Podcast GNV",
  },
  description: "Authentic conversations with Gainesville creators, entrepreneurs, artists, and changemakers.",
  keywords: [
    "Homegrown Podcast",
    "Gainesville",
    "GNV",
    "local stories",
    "entrepreneurs",
    "artists",
    "community",
    "Florida",
    "podcast",
  ],
  authors: [{ name: "Homegrown Podcast GNV" }],
  creator: "Homegrown Podcast GNV",
  publisher: "Homegrown Podcast GNV",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Homegrown Podcast GNV",
    description: "Authentic conversations with Gainesville creators, entrepreneurs, artists, and changemakers.",
    type: "website",
    url: "/",
    siteName: "Homegrown Podcast GNV",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Homegrown Podcast GNV",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Homegrown Podcast GNV",
    description: "Authentic conversations with Gainesville creators, entrepreneurs, artists, and changemakers.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: ["/favicon.ico"],
  },
  manifest: "/manifest.webmanifest",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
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
