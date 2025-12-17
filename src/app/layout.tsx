import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PT MIWARGI BERKILAU GARMENT - Solusi Terpercaya untuk Perdagangan Tekstil",
  description: "PT MIWARGI BERKILAU GARMENT adalah perusahaan perdagangan besar tekstil terkemuka di Bandung, menyediakan produk tekstil berkualitas tinggi dengan layanan profesional.",
  keywords: ["PT MIWARGI BERKILAU GARMENT", "tekstil", "garment", "perdagangan tekstil", "Bandung", "Indonesia", "kain", "pakaian"],
  authors: [{ name: "PT MIWARGI BERKILAU GARMENT" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "PT MIWARGI BERKILAU GARMENT - Solusi Terpercaya untuk Perdagangan Tekstil",
    description: "Perusahaan perdagangan besar tekstil terkemuka di Bandung dengan produk berkualitas tinggi",
    url: "https://miwargi-berkilau-garment.com",
    siteName: "PT MIWARGI BERKILAU GARMENT",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PT MIWARGI BERKILAU GARMENT",
    description: "Solusi terpercaya untuk perdagangan tekstil di Indonesia",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <meta name="facebook-domain-verification" content="748lqusvdqbteatd3n9b347069wdd3" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
