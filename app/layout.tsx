import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import JsonLd from "@/components/JsonLd";
import FirebaseAnalytics from "@/components/FirebaseAnalytics";
import GoogleTagManager from "@/components/GoogleTagManager";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#0284c7",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const gtmId = process.env.NEXT_PUBLIC_GTM_ID || "GTM-N379L42K";
const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "Y211WQLWdfyh7PZgJsrSb0qvSLBZjQh6bD8w00yDTM0";
const adsenseClientId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || "ca-pub-8719202935652940";

export const metadata: Metadata = {
  title: "Remove Background from Image for Free – 8K Ultra HD AI Cutouts | removebg by HyperLogics InfoTech",
  description: "Remove image backgrounds automatically in seconds with just one click. Don't spend hours manually picking pixels. 100% private, free 8K Ultra HD transparent PNG download with zero watermarks or server file storage. Powered by HyperLogics InfoTech.",
  icons: {
    icon: "/rbg_logo.png",
    shortcut: "/rbg_logo.png",
    apple: "/rbg_logo.png",
  },
  verification: {
    google: googleVerification,
    other: {
      "naver-site-verification": "52d097c5b981cc6d5407437bcff989ff867e5766",
    },
  },
  other: {
    "google-adsense-account": adsenseClientId,
    "application-name": "removebg by HyperLogics InfoTech",
    "apple-mobile-web-app-title": "removebg",
    "msapplication-TileColor": "#0284c7",
  },
  keywords: [
    // remove.bg Match & High-Volume Intent Keywords
    "Remove Background from Image for Free",
    "remove bg",
    "remove.bg",
    "remove.bg free alternative",
    "remove bg 8k ultra hd",
    "remove background automatically",
    "free background remover",
    "AI background removal",
    "transparent background maker",
    "remove background from image",
    "background eraser online",
    "make image transparent",
    "cut out image background",
    "automatic background remover",
    "free photo cutout tool",
    "8K background remover",
    "photo editor online free",
    "magic eraser tool",
    "bulk background remover 500 images",
    "batch background removal zip",

    // Technical & Architecture Keywords
    "HyperLogics InfoTech",
    "ONNX WASM AI model",
    "client side AI background removal",
    "sub pixel alpha masking",
    "CIELAB color space segmentation",
    "WebAssembly image processing",
    "deep learning image segmentation",
    "browser GPU acceleration",
    "zero server file storage privacy",
    "instant tab close data purge",
    "lossless HD transparent PNG export",
    "dual color gradient generator",

    // Target Audience & Use-Case Keywords
    "background remover for graphic designers",
    "background remover for ecommerce sellers",
    "background remover for photographers",
    "Amazon product photo background remover",
    "Shopify photo background editor",
    "background remover for social media creators",
    "passport photo background remover",
    "marketing banner image cutout",
    "real estate photo background remover",
    "car product photo background eraser",
    "hair and fur detail background removal"
  ],
  authors: [{ name: "HyperLogics InfoTech", url: "https://hyperlogics.web.app/" }],
  creator: "HyperLogics InfoTech",
  publisher: "HyperLogics InfoTech",
  metadataBase: new URL("https://removebg2.web.app/"),
  alternates: {
    canonical: "https://removebg2.web.app/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Remove Background from Image for Free – 8K Ultra HD | removebg",
    description: "Remove image backgrounds automatically in seconds with just one click. 100% private, free 8K Ultra HD transparent PNG download with zero watermarks.",
    url: "https://removebg2.web.app/",
    siteName: "removebg by HyperLogics InfoTech",
    images: [
      {
        url: "https://removebg2.web.app/rbg_logo.png",
        width: 1200,
        height: 630,
        alt: "removebg - Free AI Background Remover by HyperLogics InfoTech",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Remove Background from Image for Free – removebg",
    description: "Remove image backgrounds automatically in seconds with 8K Ultra HD precision and zero server file storage.",
    images: ["https://removebg2.web.app/rbg_logo.png"],
  },
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <meta name="google-site-verification" content={googleVerification} />
        <meta name="naver-site-verification" content="52d097c5b981cc6d5407437bcff989ff867e5766" />
        <meta name="google-adsense-account" content={adsenseClientId} />
        <link rel="icon" href="/rbg_logo.png" type="image/png" />
        <link rel="apple-touch-icon" href="/rbg_logo.png" />
        <script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClientId}`}
          crossOrigin="anonymous"
        />
        <GoogleTagManager />
        <JsonLd />
      </head>
      <body
        className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-cyan-500 selection:text-white"
        suppressHydrationWarning
      >
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        <FirebaseAnalytics />
        {children}
      </body>
    </html>
  );
}
