import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://canarydrones.com"),
  title: {
    default: "Canary Drones | Professional Aerial Photography & Video",
    template: "%s | Canary Drones"
  },
  referrer: 'origin-when-cross-origin',
  authors: [{ name: 'Joe Bohannon' }],
  creator: 'Joe Bohannon',
  publisher: 'Optimum Dynamics',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  description: "Premier drone services for real estate, construction, and events. FAA licensed pilots delivering stunning 4K visuals.",
  openGraph: {
    title: "Canary Drones",
    description: "Professional Drone Services",
    images: ["/og-image.jpg"],
    type: 'website',
    locale: 'en_US',
    url: 'https://canarydrones.com',
    siteName: 'Canary Drones',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Canary Drones',
    description: 'Premier drone services for real estate, construction, and events.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
