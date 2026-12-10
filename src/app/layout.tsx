import type { Metadata } from "next";
import { Fredoka, Manrope, Nunito } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/lib/store-context";
import { FloatingBubbleNav } from "@/components/FloatingBubbleNav";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { SearchOverlay } from "@/components/SearchOverlay";

const nunito = Nunito({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-nunito",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-fredoka",
  display: "swap",
});

export const metadata: Metadata = {
  title: "XIMIVOGUE Mongolia — Little Things, Big Happiness",
  description:
    "XIMIVOGUE Mongolia — 1,228 өдөр тутмын хөөрхөн бүтээгдэхүүн: чихмэл тоглоом, таавчиг, бичиг хэрэг, гоо сайхан, гэр ахуй, гоёл чимэглэл. Содон бөмбөгөр & Tara Center 1F.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="mn"
      className={`${nunito.variable} ${manrope.variable} ${fredoka.variable}`}
    >
      <body>
        <StoreProvider>
          <FloatingBubbleNav />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
          <SearchOverlay />
        </StoreProvider>
      </body>
    </html>
  );
}
