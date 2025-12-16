import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://canarydrones.com"), // Replace with actual domain
  title: "Canary Drones | Professional Aerial Photography & Video",
  referrer: 'origin-when-cross-origin',
  authors: [{ name: 'Joe Bohannon' }],
  creator: 'Joe Bohannon',
  publisher: 'Optimum Dynamics',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  description:
    "Premier drone services for real estate, construction, and events. FAA licensed pilots delivering stunning 4K visuals.",
  openGraph: {
    title: "Canary Drones",
    description: "Professional Drone Services",
    images: ["/og-image.jpg"],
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
