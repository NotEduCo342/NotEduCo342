import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./styles/silver.css";
import "./styles/motion.css";

const ink = localFont({
  src: [
    {
      path: "./fonts/CormorantGaramond_400Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/CormorantGaramond_400Regular_Italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  display: "swap",
  variable: "--font-ink",
  fallback: ["Georgia", "serif"],
  adjustFontFallback: false,
});

const FAVICON =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64'/%3E%3Cpath fill='%23ddd' d='M32 0 Q33 30 55 31 Q33 32 32 64 Q30 32 9 31 Q31 30 32 0'/%3E%3C/svg%3E";

export const viewport: Viewport = {
  themeColor: "#000000",
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://noteduco342.ir",
  ),
  title: "342",
  description: "Most people experience the surface. I work beneath it.",
  icons: {
    icon: FAVICON,
  },
  openGraph: {
    title: "342 — NotEduCo342",
    description: "Most people experience the surface. I work beneath it.",
    images: [{ url: "/mark.webp", width: 1672, height: 941, alt: "342" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "342 — NotEduCo342",
    description: "Most people experience the surface. I work beneath it.",
    images: ["/mark.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={ink.variable}>
      <body>{children}</body>
    </html>
  );
}
