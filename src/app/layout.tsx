import type { Metadata } from "next";
import { Space_Grotesk, Inter, Sora } from "next/font/google";
import "./globals.css";
import { Analytics } from "@/components/ui/Analytics";
import { SkipLink } from "@/components/ui/SkipLink";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "Utkarsh Verma — Frontend Developer & UI/UX Designer",
  description:
    "I build thoughtful digital experiences by combining modern frontend development, creative design, and interactive motion. Portfolio of Utkarsh Verma, Frontend Developer & UI/UX Designer based in Barabanki, Uttar Pradesh.",
  keywords: [
    "Utkarsh Verma",
    "Frontend Developer",
    "UI/UX Designer",
    "Next.js",
    "React",
    "GSAP",
    "Figma",
    "Web Developer India",
  ],
  authors: [{ name: "Utkarsh Verma" }],
  creator: "Utkarsh Verma",
  openGraph: {
    title: "Utkarsh Verma — Frontend Developer & UI/UX Designer",
    description:
      "I build thoughtful digital experiences by combining modern frontend development, creative design, and interactive motion.",
    url: "https://utkarshverma.dev",
    siteName: "Utkarsh Verma Portfolio",
    images: [
      {
        url: "/images/image2.jpg",
        width: 1200,
        height: 1500,
        alt: "Utkarsh Verma",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Utkarsh Verma — Frontend Developer & UI/UX Designer",
    description:
      "I build thoughtful digital experiences by combining modern frontend development, creative design, and interactive motion.",
    images: ["/images/image2.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
  },
  manifest: "/site.webmanifest",
  category: "technology",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${sora.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-bg text-text font-body overflow-x-hidden">
        <SkipLink />
        <Analytics />
        {children}
      </body>
    </html>
  );
}