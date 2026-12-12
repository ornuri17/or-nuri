import type { Metadata, Viewport } from "next";
import "./globals.css";
import { metadata as siteMetadata, jsonLd } from "./metadata";
import WebMCPProvider from "./components/WebMCPProvider";
import MotionProvider from "./components/MotionProvider";

export const metadata: Metadata = siteMetadata;

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#f7f4ee',
  colorScheme: 'light',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // /he/ gets lang="he" dir="rtl" on <html> after the build (scripts/localize-html.mjs), hence suppressHydrationWarning.
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        {/* Preconnect to Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Geist:wght@300..800&family=Heebo:wght@300..800&display=swap"
        />

        {/* Google Analytics */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-V8T8W9TY6N" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-V8T8W9TY6N');
            `,
          }}
        />

        {/* AI agent discovery hint */}
        <link rel="alternate" type="text/plain" href="/llms.txt" title="AI-readable profile" />
        <meta name="ai-agent-profile" content="https://or-nuri.com/for-bots" />
        <link rel="me" href="https://www.linkedin.com/in/or-nuri/" />

        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Without JavaScript, scroll animations never run and their elements stay
            at opacity 0. Show everything, and open the FAQ answers and full About text. */}
        <noscript
          dangerouslySetInnerHTML={{
            __html:
              '<style>[style*="opacity:0"]{opacity:1!important;transform:none!important}.faq-answer,.about-full{grid-template-rows:1fr!important}</style>',
          }}
        />
      </head>
      <body className="antialiased grain">
        <WebMCPProvider />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
