import Image from "next/image";
import type { Metadata } from "next";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { catalog } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Нийтлэл & зөвлөгөө | XIMIVOGUE Mongolia",
  description: "XIMIVOGUE Mongolia албан ёсны нийтлэл, бүтээгдэхүүний зөвлөгөө болон мэдээлэл.",
};

export default function ArticlesPage() {
  return (
    <div className="container" style={{ paddingTop: 102, paddingBottom: 76 }}>
      <span className="pill-badge" style={{ background: "#FFE2EC", color: "#B93764", marginBottom: 10 }}>
        <BookOpen size={13} /> XIMIVOGUE JOURNAL · {catalog.articles.length} НИЙТЛЭЛ
      </span>
      <h1 className="font-playful" style={{ fontSize: "clamp(30px, 4.2vw, 48px)", margin: "0 0 28px" }}>
        Нийтлэл ба хэрэгтэй зөвлөгөө
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))",
          gap: 20,
        }}
      >
        {catalog.articles.map((art) => (
          <article
            key={art.id}
            id={`article-${art.id}`}
            style={{
              background: "#FFFFFF",
              borderRadius: 26,
              overflow: "hidden",
              border: "1.5px solid var(--line-soft)",
              boxShadow: "var(--shadow-card)",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {art.image && (
              <div style={{ position: "relative", aspectRatio: "16 / 10", background: "#FFF2F6" }}>
                <Image
                  src={art.image}
                  alt={art.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
            )}
            <div style={{ padding: 20, display: "flex", flexDirection: "column", gap: 10, flex: 1 }}>
              <div style={{ fontSize: 11.5, fontWeight: 700, color: "var(--berry)" }}>
                {art.createdAt ? new Date(art.createdAt).toLocaleDateString("mn-MN") : "XIMIVOGUE"}
              </div>
              <h2 style={{ margin: 0, fontSize: 17, fontWeight: 800, lineHeight: 1.38 }}>{art.title}</h2>
              {art.summary && (
                <p style={{ margin: 0, fontSize: 13.5, color: "var(--cocoa-soft)", lineHeight: 1.65 }}>
                  {art.summary}
                </p>
              )}
              <a
                href={art.sourceUrl}
                target="_blank"
                rel="noreferrer"
                style={{
                  marginTop: "auto",
                  paddingTop: 10,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                  fontSize: 13,
                  fontWeight: 800,
                  color: "var(--berry)",
                }}
              >
                Бүрэн унших <ArrowUpRight size={14} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
