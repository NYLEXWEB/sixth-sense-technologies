import type { Metadata, Viewport } from "next";
import { Manrope, Geist_Mono } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b0f19" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.sensixglobal.com"),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  },
  title: {
    default: "CCTV Installation & Security Systems in Thiruvananthapuram | Sixth Sense Technologies",
    template: "%s | Sixth Sense Technologies",
  },
  description: "Sixth Sense Technologies (Senixglobal) provides CCTV installation, AI CCTV Alert, gate automation, smart door locks, video door phones, home automation, access control, and IT infrastructure in Thiruvananthapuram, Kerala. Call or WhatsApp +91 97471 68484.",
  keywords: [
    "CCTV Installation Thiruvananthapuram",
    "Best CCTV Dealer Thiruvananthapuram",
    "Security System Supplier Kerala",
    "Security Camera Installation Kerala",
    "Biometric Attendance System Kerala",
    "Access Control System Kerala",
    "Video Door Phone Kerala",
    "Smart Lock Installation Kerala",
    "Home Security Kerala",
    "Office CCTV Kerala",
    "Warehouse CCTV Kerala",
    "Industrial CCTV Kerala",
    "Fire Alarm System Kerala",
    "Intruder Alarm Kerala",
    "Networking Solutions Kerala",
    "Structured Cabling Kerala",
    "Annual Maintenance CCTV Kerala",
    "AI CCTV Installation Kerala",
    "Commercial CCTV Kerala",
    "Residential CCTV Kerala",
    "Senixglobal",
    "Sixth Sense Technologies Thiruvananthapuram",
    "Gate Automation Oman Saudi Arabia",
    "Enterprise Software Solutions GCC"
  ],
  alternates: {
    canonical: "https://www.sensixglobal.com/",
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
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
  authors: [{ name: "Senixglobal" }],
  creator: "Senixglobal",
  publisher: "Senixglobal",
  formatDetection: {
    email: false,
    address: true,
    telephone: true,
  },
  openGraph: {
    title: "CCTV Installation & Security Systems in Thiruvananthapuram | Sixth Sense Technologies",
    description: "Sixth Sense Technologies provides CCTV installation, AI CCTV Alert, gate automation, smart door locks, biometric access control, and IT infrastructure in Thiruvananthapuram, Kerala.",
    url: "https://www.sensixglobal.com/",
    siteName: "Sixth Sense Technologies",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/images/cctv-camera-dealer-kerala-hero-showcase.webp",
        width: 1200,
        height: 630,
        alt: "Sixth Sense Technologies CCTV installation and security solutions in Thiruvananthapuram",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CCTV Installation & Security Systems in Thiruvananthapuram | Sixth Sense Technologies",
    description: "CCTV installation, AI CCTV Alert, gate automation, smart door locks, biometric access controls, and IT infrastructure across Thiruvananthapuram, Kerala.",
    images: ["/images/cctv-camera-dealer-kerala-hero-showcase.webp"],
  },
  other: {
    "geo.region": "IN-KL",
    "geo.placename": "Thiruvananthapuram",
    "geo.position": "8.493188;76.943960",
    "ICBM": "8.493188, 76.943960",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-white text-text-dark">
        {children}
      </body>
    </html>
  );
}
