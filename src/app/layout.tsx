import type { Metadata, Viewport } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import "./globals.css";

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Materi Persidangan HmI · Komisariat Sains dan Teknologi",
  description:
    "Media presentasi dan pembelajaran persidangan HmI Komisariat Sains dan Teknologi Cabang Kabupaten Bandung: mekanisme, teknik, dan etika persidangan.",
  icons: { icon: "/logo-hmi.png", apple: "/logo-hmi.png" },
};

export const viewport: Viewport = {
  themeColor: "#0a0a08",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${barlow.variable} ${barlowCondensed.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
