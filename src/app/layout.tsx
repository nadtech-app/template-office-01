import Script from "next/script";
import type { Metadata } from "next";
import Header from "@/components/sites/buffgreen/Header";
import Footer from "@/components/sites/buffgreen/Footer";
import FloatingContact from "@/components/sites/buffgreen/FloatingContact";
import { site } from "@/lib/data";
import "./globals.css";


export const metadata: Metadata = {
  title: { default: "BuffGreen - Giải pháp thiết bị văn phòng", template: "%s | BuffGreen" },
  description: site.footer.about,
  icons: site.favicon,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css" /><link rel="stylesheet" href="/fa-icon-size.css" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@300;400;500;600;700&display=swap" />
      </head>
      <body>
        <script src="/demo-form.js" async />
        <Header />
        <main className="pt-[70px]">{children}</main>
        <Footer />
        <FloatingContact />
        <Script src="/gsap-fx.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
