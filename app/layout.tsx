import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";

export const metadata: Metadata = {
  title: {
    default: "Florix Technologies — Smart Technology Solutions",
    template: "%s | Florix Technologies"
  },
  description: "Florix Technologies delivers managed IT & cloud, custom software development, AI & automation, workplace IT setups, and professional IT training.",
  keywords: [
    "Managed IT Services",
    "Cloud Solutions",
    "Software Development",
    "AI Chatbots",
    "Workflow Automation",
    "IT Support Kochi",
    "Microsoft 365 Deployment",
    "Florix Technologies"
  ],
  authors: [{ name: "Florix Technologies" }],
  creator: "Florix Technologies",
  publisher: "Florix Technologies",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.florix.in"),
  openGraph: {
    title: "Florix Technologies — Empowering Businesses Through Smart Technology Solutions",
    description: "End-to-end technology solutions: Managed IT & Cloud, Software & Digital, Hardware Infrastructure, and Professional IT Programs.",
    url: "https://www.florix.in",
    siteName: "Florix Technologies",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Florix Technologies",
    description: "Empowering businesses through smart, scalable and secure technology solutions.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/logo/florix-icon.png",
    shortcut: "/logo/florix-icon.png",
    apple: "/logo/florix-icon.png",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen flex flex-col bg-[#FCFDFD] text-[#111111] antialiased">
        <Navbar />
        <main className="flex-grow pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
