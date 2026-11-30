import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/context/LanguageContext";

export const metadata: Metadata = {
  title: "প্রগতি ২১ – শামসুন্নাহার-ওসমান গনি শিক্ষানিকেতন | অফিসিয়াল ওয়েবসাইট",
  description:
    "শামসুন্নাহার-ওসমান গনি শিক্ষানিকেতনের এসএসসি ২০২১ ব্যাচ 'প্রগতি ২১'-এর অফিসিয়াল ওয়েবসাইট। আমাদের পরিচয়, কার্যক্রম, সামাজিক উদ্যোগ এবং সোনালী ক্যাম্পাসের স্মৃতি অ্যালবাম।",
  keywords: [
    "প্রগতি ২১",
    "Progoti 21",
    "শামসুন্নাহার-ওসমান গনি শিক্ষানিকেতন",
    "এসএসসি ব্যাচ ২০২১",
    "SSC Batch 2021",
    "Progoti 21 Official",
  ],
  authors: [{ name: "প্রগতি ২১" }],
  icons: {
    icon: "/images/logo.jpg",
    apple: "/images/logo.jpg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="bn" className="scroll-smooth">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                localStorage.removeItem('progoti_theme');
                document.documentElement.classList.remove('dark');
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans antialiased">
        <LanguageProvider>
          <Navbar />
          <main className="flex-1 flex flex-col">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
