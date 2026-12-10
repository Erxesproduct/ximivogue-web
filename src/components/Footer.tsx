import Link from "next/link";
import { ArrowUpRight, Clock, Heart, Mail, MapPin, Phone } from "lucide-react";
import { STORE_CONFIG } from "@/lib/store-config";

export function Footer() {
  return (
    <footer className="site-footer">
      {/* Playful Rounded Brand Ending Band */}
      <div className="container" style={{ paddingTop: 46 }}>
        <div
          style={{
            borderRadius: 32,
            padding: "clamp(26px, 4.5vw, 46px)",
            background:
              "linear-gradient(135deg, #FFD8E5 0%, #E7DCFF 48%, #D4EEFF 100%)",
            border: "2px solid #FFFFFF",
            boxShadow: "0 16px 40px rgba(173, 108, 134, 0.14)",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 20,
          }}
        >
          <div>
            <div
              className="pill-badge"
              style={{
                background: "rgba(255,255,255,0.88)",
                color: "var(--berry)",
                marginBottom: 10,
              }}
            >
              <Heart size={12} fill="currentColor" /> LITTLE THINGS, BIG HAPPINESS
            </div>
            <div
              className="font-playful"
              style={{
                fontSize: "clamp(34px, 5vw, 56px)",
                lineHeight: 0.98,
                color: "var(--cocoa)",
                letterSpacing: "0.04em",
              }}
            >
              XIMIVOGUE
            </div>
            <p
              style={{
                margin: "8px 0 0",
                fontSize: 14.5,
                fontWeight: 600,
                color: "var(--cocoa-soft)",
                maxWidth: 460,
              }}
            >
              {STORE_CONFIG.subtitleMn}
            </p>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <a
              href={STORE_CONFIG.social.instagram}
              target="_blank"
              rel="noreferrer"
              className="btn-jelly btn-jelly-cream"
              style={{ minHeight: 42, padding: "0 18px", fontSize: 12.5 }}
            >
              Instagram <ArrowUpRight size={14} />
            </a>
            <a
              href={STORE_CONFIG.social.facebook}
              target="_blank"
              rel="noreferrer"
              className="btn-jelly btn-jelly-cream"
              style={{ minHeight: 42, padding: "0 18px", fontSize: 12.5 }}
            >
              Facebook <ArrowUpRight size={14} />
            </a>
            <a
              href={STORE_CONFIG.social.youtube}
              target="_blank"
              rel="noreferrer"
              className="btn-jelly btn-jelly-cream"
              style={{ minHeight: 42, padding: "0 18px", fontSize: 12.5 }}
            >
              YouTube <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </div>

      {/* Structured Friendly Columns */}
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-title">XIMIVOGUE MONGOLIA</div>
            <p
              style={{
                margin: "0 0 14px",
                fontSize: 14,
                color: "var(--cocoa-soft)",
                lineHeight: 1.7,
              }}
            >
              Орчин цагийн тренд болж буй загварлаг, хөөрхөн өдөр тутмын хэрэглээний 1,228 гаруй
              бүтээгдэхүүний албан ёсны онлайн дэлгүүр.
            </p>
            <div style={{ display: "grid", gap: 8, fontSize: 13.5 }}>
              <a
                href={`tel:${STORE_CONFIG.phone}`}
                style={{ display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 700 }}
              >
                <Phone size={15} color="var(--berry)" /> {STORE_CONFIG.phone}
              </a>
              <a
                href={`mailto:${STORE_CONFIG.email}`}
                style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "var(--cocoa-soft)", wordBreak: "break-all" }}
              >
                <Mail size={15} color="var(--berry)" /> {STORE_CONFIG.email}
              </a>
            </div>
          </div>

          <div>
            <div className="footer-title">ҮНДСЭН АНГИЛАЛ</div>
            <ul className="footer-links">
              <li><Link href="/products?group=toys-plush">Тоглоом &amp; чихмэл</Link></li>
              <li><Link href="/products?group=beauty">Гоо сайхан</Link></li>
              <li><Link href="/products?group=stationery">Бичиг хэрэг</Link></li>
              <li><Link href="/products?group=home-living">Гэр ахуй</Link></li>
              <li><Link href="/products?group=jewelry">Гоёл чимэглэл</Link></li>
              <li><Link href="/products?group=slippers">Таавчиг</Link></li>
              <li><Link href="/products?group=party-shop">Party shop</Link></li>
            </ul>
          </div>

          <div>
            <div className="footer-title">ҮЙЛЧИЛГЭЭ</div>
            <ul className="footer-links">
              <li><Link href="/delivery">Хүргэлтийн мэдээлэл (7,700₮)</Link></li>
              <li><Link href="/articles">Нийтлэл &amp; зөвлөгөө</Link></li>
              <li><Link href="/about">Бидний тухай</Link></li>
              <li><Link href="/orders">Миний захиалга</Link></li>
              <li><Link href="/wishlist">Хадгалсан бараа</Link></li>
              <li><Link href="/cart">Миний сагс</Link></li>
            </ul>
          </div>

          <div>
            <div className="footer-title">САЛБАР ДЭЛГҮҮРҮҮД</div>
            <div style={{ display: "grid", gap: 14, fontSize: 13.5, color: "var(--cocoa-soft)" }}>
              {STORE_CONFIG.branches.map((br) => (
                <div
                  key={br.id}
                  style={{
                    padding: 12,
                    borderRadius: 16,
                    background: "rgba(255,255,255,0.75)",
                    border: "1px solid #FFFFFF",
                  }}
                >
                  <div style={{ fontWeight: 800, color: "var(--cocoa)", marginBottom: 3 }}>
                    {br.name}
                  </div>
                  <div style={{ display: "flex", gap: 6, alignItems: "flex-start", fontSize: 12.5 }}>
                    <MapPin size={14} color="var(--berry)" style={{ flexShrink: 0, marginTop: 2 }} />
                    <span>{br.address}</span>
                  </div>
                  <div style={{ display: "flex", gap: 6, alignItems: "center", fontSize: 12, marginTop: 4, color: "var(--berry-dark)", fontWeight: 700 }}>
                    <Clock size={13} /> {br.hours}
                    {br.closedNote ? ` · ${br.closedNote}` : ""}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div
          style={{
            padding: "22px 0 32px",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 10,
            fontSize: 12.5,
            color: "var(--cocoa-soft)",
          }}
        >
          <div>© {new Date().getFullYear()} XIMIVOGUE Mongolia. Бүх эрх хуулиар хамгаалагдсан.</div>
          <div>{STORE_CONFIG.deliveryTimeframe}</div>
        </div>
      </div>
    </footer>
  );
}
