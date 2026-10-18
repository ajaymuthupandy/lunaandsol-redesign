import type { Metadata, Viewport } from "next";
import { Montserrat, Poppins } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lunaandsol.id"),
  title: "Luna & Sol — Reformer, Mat, Barre & Yoga in Berawa, Bali",
  description:
    "Boutique Pilates and yoga studio in Berawa, Bali. Reformer, Mat Pilates, Barre and Yoga classes for every level.",
  openGraph: {
    title: "Luna & Sol — Pilates & Yoga in Berawa, Bali",
    description: "Reformer, Mat, Barre & Yoga classes for every level.",
    images: ["/images/class/hiit-mat.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#9f8756",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${montserrat.variable} ${poppins.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
