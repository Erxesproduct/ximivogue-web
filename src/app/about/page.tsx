import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { catalog } from "@/lib/catalog";
import { STORE_CONFIG } from "@/lib/store-config";

export const metadata: Metadata = {
  title: "Бидний тухай | XIMIVOGUE Mongolia",
  description:
    "XIMIVOGUE Mongolia — Содон бөмбөгөр 1 давхар, Tara Center 1 давхар. LITTLE THINGS, BIG HAPPINESS.",
};

export default function AboutPage() {
  return (
    <div className="container" style={{ paddingTop: 102, paddingBottom: 76 }}>
      <span className="pill-badge" style={{ background: "#EFE6FF", color: "#6C45A8", marginBottom: 10 }}>
        ABOUT XIMIVOGUE MONGOLIA
      </span>
      <h1 className="font-playful" style={{ fontSize: "clamp(32px, 4.6vw, 52px)", margin: "0 0 28px" }}>
        LITTLE THINGS, BIG HAPPINESS.
      </h1>

      <div className="split-2" style={{ gap: 34, marginBottom: 48 }}>
        <div style={{ display: "grid", gap: 16 }}>
          <p style={{ margin: 0, fontSize: 15, color: "var(--cocoa-soft)", lineHeight: 1.8 }}>
            {catalog.shop.aboutBody || catalog.shop.description}
          </p>

          <div
            style={{
              padding: 20,
              borderRadius: 22,
              background: "#FFFFFF",
              border: "1.5px solid var(--line-soft)",
              display: "grid",
              gap: 10,
              fontSize: 14,
            }}
          >
            <a href={`tel:${STORE_CONFIG.phone}`} style={{ display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 800 }}>
              <Phone size={16} color="var(--berry)" /> {STORE_CONFIG.phone}
            </a>
            <a href={`mailto:${STORE_CONFIG.email}`} style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "var(--cocoa-soft)" }}>
              <Mail size={16} color="var(--berry)" /> {STORE_CONFIG.email}
            </a>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <Link href="/products" className="btn-jelly btn-jelly-pink">
              Бүх бараа үзэх
            </Link>
            <a href={STORE_CONFIG.social.instagram} target="_blank" rel="noreferrer" className="btn-jelly btn-jelly-cream">
              Instagram <ArrowUpRight size={14} />
            </a>
            <a href={STORE_CONFIG.social.facebook} target="_blank" rel="noreferrer" className="btn-jelly btn-jelly-cream">
              Facebook <ArrowUpRight size={14} />
            </a>
          </div>
        </div>

        <div
          style={{
            position: "relative",
            aspectRatio: "16 / 11",
            borderRadius: 30,
            overflow: "hidden",
            border: "2px solid #FFFFFF",
            boxShadow: "var(--shadow-bubble)",
          }}
        >
          <Image
            src="/images/hero-ximivogue.webp"
            alt="XIMIVOGUE Cute World"
            fill
            sizes="(max-width: 960px) 100vw, 48vw"
            style={{ objectFit: "cover", objectPosition: "75% 50%" }}
          />
        </div>
      </div>

      <h2 className="font-playful" style={{ fontSize: "clamp(24px, 3vw, 34px)", margin: "0 0 18px" }}>
        Манай салбар дэлгүүрүүд
      </h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 18 }}>
        {STORE_CONFIG.branches.map((br) => (
          <div
            key={br.id}
            style={{
              background: "#FFFFFF",
              border: "1.5px solid var(--line-soft)",
              borderRadius: 24,
              padding: 24,
              boxShadow: "var(--shadow-card)",
              display: "grid",
              gap: 8,
            }}
          >
            <h3 className="font-playful" style={{ margin: 0, fontSize: 20 }}>{br.name}</h3>
            <div style={{ display: "flex", gap: 8, fontSize: 14, color: "var(--cocoa-soft)" }}>
              <MapPin size={16} color="var(--berry)" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{br.address}</span>
            </div>
            <div style={{ display: "flex", gap: 8, fontSize: 13.5, fontWeight: 700, color: "var(--berry-dark)" }}>
              <Clock size={15} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>
                {br.hours} {br.closedNote ? `· ${br.closedNote}` : ""}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
