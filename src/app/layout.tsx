import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "XIMIVOGUE Mongolia — Little Things, Big Happiness",
  description: "XIMIVOGUE Mongolia lifestyle e-commerce storefront.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="mn">
      <body>{children}</body>
    </html>
  );
}
