import { Suspense } from "react";
import type { Metadata } from "next";
import { CatalogBrowser } from "@/components/CatalogBrowser";

export const metadata: Metadata = {
  title: "Бүх бүтээгдэхүүн (1,228) | XIMIVOGUE Mongolia",
  description:
    "XIMIVOGUE Mongolia — 1,228 хөөрхөн өдөр тутмын бүтээгдэхүүн: чихмэл тоглоом, таавчиг, бичиг хэрэг, гоо сайхан, гэр ахуй, гоёл чимэглэл.",
};

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="container" style={{ padding: "120px 24px", textAlign: "center" }}>
          Бүтээгдэхүүнүүдийг ачаалж байна...
        </div>
      }
    >
      <CatalogBrowser />
    </Suspense>
  );
}
