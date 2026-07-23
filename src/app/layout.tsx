import type { Metadata } from "next";
import { Syne, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { DrawerProvider } from "@/lib/DrawerContext";
import ContactDrawer from "@/components/ContactDrawer";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-syne",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Neuronix Tech Labs — Web, AI & Automation Solutions",
    template: "%s | Neuronix Tech Labs",
  },
  description:
    "Pakistan-based technology agency building websites, applications, AI systems, and business automations for companies worldwide.",
  keywords:
    "web development pakistan, ai agency, app development pakistan, seo agency pakistan, ai automation, Neuronix Tech Labs, software house pakistan",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Neuronix Tech Labs",
  },
  robots: "index, follow",
  metadataBase: new URL("https://Neuronixtechlabs.io"),
  icons: {
    icon: [
      { url: "/favicon.webp", sizes: "any", type: "image/webp" },
    ],
    apple: { url: "/favicon.webp", sizes: "180x180", type: "image/webp" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth no-scrollbar">
      <body
        className={`${syne.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <DrawerProvider>
          <ContactDrawer />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </DrawerProvider>
        <script src="//code.tidio.co/12sifj9ymt9si0gjycbfqofuzsac5k8s.js" async />
      </body>
    </html>
  );
}
