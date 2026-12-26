import type { Metadata, Viewport } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";

const BASE_URL = "https://anurag008w.github.io/github-portfolio-template";
const GITHUB_URL = "https://github.com/anurag008w";

export const viewport: Viewport = {
  themeColor: "#6366f1",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: "Anurag Wankhede - App Builder | Portfolio",
    template: "%s | Anurag Wankhede",
    absolute: "Anurag Wankhede - App Builder | Portfolio",
  },
  description: "Portfolio of Anurag Wankhede - a student who builds apps by directing AI. Real projects, live GitHub numbers, and links to the sites he has shipped.",
  keywords: [
    "Anurag Wankhede",
    "Portfolio",
    "App Builder",
    "AI-Assisted Developer",
    "Student",
    "Open Source",
    "GitHub",
    "Web Developer",
    "JavaScript",
    "TypeScript",
    "India",
  ],
  authors: [{ name: "Anurag Wankhede", url: GITHUB_URL }],
  creator: "Anurag Wankhede",
  publisher: "Anurag Wankhede",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      maxImagePreview: "large",
      maxSnippet: -1,
      maxVideoPreview: -1,
    },
  },
  alternates: {
    canonical: BASE_URL,
    languages: {
      "en-US": BASE_URL,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: BASE_URL,
    siteName: "Anurag Wankhede Portfolio",
    title: "Anurag Wankhede - App Builder | Portfolio",
    description: "Portfolio of Anurag Wankhede - a student who builds apps by directing AI. Real projects, live GitHub numbers, and links to the sites he has shipped.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Anurag Wankhede Portfolio",
        type: "image/png",
      },
    ],
    videos: [],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anurag Wankhede - App Builder",
    description: "Student. Builds apps by directing AI. Public work on GitHub.",
    images: ["/og-image.png"],
  },
  facebook: {
    appId: "",
  },
  appLinks: {
    ios: {},
    android: {
      package: "",
    },
    windows: {},
  },
  archives: [GITHUB_URL],
  bookmarks: [GITHUB_URL],
  category: "Portfolio",
  classification: "Personal Website",
  other: {
    "og:type": "website",
    "og:site_name": "Anurag Wankhede Portfolio",
    "og:locale": "en_US",
    "geo.region": "IN",
    "geo.country": "IN",
    "DC.title": "Anurag Wankhede - App Builder",
    "DC.creator": "Anurag Wankhede",
    "DC.publisher": "Anurag Wankhede",
    "DC.description": "Portfolio of Anurag Wankhede - a student who builds apps by directing AI.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased" style={{ fontFamily: "Inter, system-ui, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
