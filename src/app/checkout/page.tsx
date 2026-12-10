"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertCircle, ArrowLeft, CheckCircle2, ShieldCheck, Truck } from "lucide-react";
import { formatMnt } from "@/lib/catalog";
import { STORE_CONFIG } from "@/lib/store-config";
import { useStore } from "@/lib/store-context";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, subtotal, selectedZoneId, setSelectedZoneId, placeOrder } = useStore();

  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [district, setDistrict] = useState("Сүхбаатар дүүрэг");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");
  const [paymentMode, setPaymentMode] = useState<
    "qpay_pending_admin_setup" | "bank_transfer_pending"
  >("qpay_pending_admin_setup");
  const [error, setError] = useState("");

  const activeZone =
    STORE_CONFIG.deliveryZones.find((z) => z.id === selectedZoneId) ||
    STORE_CONFIG.deliveryZones[0];
  const deliveryFee = activeZone.fee;
  const total = subtotal + deliveryFee;

  if (cart.length === 0) {
    return (
      <div className="container" style={{ padding: "120px 24px 84px", textAlign: "center" }}>
        <h1 className="font-playful" style={{ fontSize: 34, margin: "0 0 12px" }}>
          Таны сагс хоосон байна
        </h1>
        <Link href="/products" className="btn-jelly btn-jelly-pink">
          Бүтээгдэхүүн сонгох
        </Link>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim()) {
      setError("Хүлээн авагчийн нэр болон утасны дугаараа оруулна уу.");
      return;
    }
    if (!activeZone.isPickup && !address.trim()) {
      setError("Хүргэлтийн дэлгэрэнгүй хаягаа оруулна уу.");
      return;
    }
    setError("");
    const order = placeOrder({
      customerName,
      phone,
      email,
      district: activeZone.isPickup ? activeZone.title : district,
      address: activeZone.isPickup ? activeZone.description : address,
      note,
      deliveryZoneId: activeZone.id,
      paymentMode,
    });
    router.push(`/orders?new=${encodeURIComponent(order.orderNumber)}`);
  };

  return (
    <div className="container" style={{ paddingTop: 98, paddingBottom: 72 }}>
      <Link
        href="/cart"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          fontSize: 13.5,
          fontWeight: 700,
          color: "var(--cocoa-soft)",
          marginBottom: 16,
        }}
      >
        <ArrowLeft size={14} /> Сагс руу буцах
      </Link>

      <h1 className="font-playful" style={{ fontSize: "clamp(30px, 4vw, 44px)", margin: "0 0 24px" }}>
        Захиалга бүртгүүлэх
      </h1>

      <form
        onSubmit={handleSubmit}
        className="split-2"
        style={{ gridTemplateColumns: "minmax(0, 1.25fr) minmax(0, 0.85fr)", alignItems: "start" }}
      >
        <div style={{ display: "grid", gap: 20 }}>
          {/* 1. Delivery Zones */}
          <div
            style={{
              background: "#FFFFFF",
              border: "1.5px solid var(--line-soft)",
              borderRadius: 26,
              padding: 22,
              display: "grid",
              gap: 12,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 800, fontSize: 15 }}>
              <Truck size={18} color="var(--berry)" /> 1. Хүргэлт эсвэл салбараас авах
            </div>
            {STORE_CONFIG.deliveryZones.map((zone) => {
              const selected = zone.id === activeZone.id;
              return (
                <label
                  key={zone.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    gap: 12,
                    padding: 14,
                    borderRadius: 18,
                    border: selected
                      ? "2px solid var(--berry)"
                      : "1.5px solid var(--line-strong)",
                    background: selected ? "#FFF2F7" : "#FFFFFF",
                    cursor: "pointer",
                  }}
                >
                  <div style={{ display: "flex", gap: 10 }}>
                    <input
                      type="radio"
                      name="deliveryZone"
                      checked={selected}
                      onChange={() => setSelectedZoneId(zone.id)}
                      style={{ marginTop: 3 }}
                    />
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 800 }}>{zone.title}</div>
                      <div style={{ fontSize: 12.5, color: "var(--cocoa-soft)", marginTop: 3 }}>
                        {zone.description} · <em>{zone.eta}</em>
                      </div>
                    </div>
                  </div>
                  <strong className="font-price" style={{ fontSize: 14, color: "var(--berry)", whiteSpace: "nowrap" }}>
                    {zone.fee === 0 ? "Үнэгүй" : formatMnt(zone.fee)}
                  </strong>
                </label>
              );
            })}
          </div>

          {/* 2. Customer Info */}
          <div
            style={{
              background: "#FFFFFF",
              border: "1.5px solid var(--line-soft)",
              borderRadius: 26,
              padding: 22,
              display: "grid",
              gap: 14,
            }}
          >
            <div style={{ fontWeight: 800, fontSize: 15 }}>2. Хүлээн авагчийн мэдээлэл</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(195px, 1fr))", gap: 12 }}>
              <div>
                <label htmlFor="xm-name" style={{ display: "block", fontSize: 12.5, fontWeight: 700, marginBottom: 6 }}>
                  Нэр *
                </label>
                <input
                  id="xm-name"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Жишээ: Мишээл"
                  className="cute-input"
                />
              </div>
              <div>
                <label htmlFor="xm-phone" style={{ display: "block", fontSize: 12.5, fontWeight: 700, marginBottom: 6 }}>
                  Утасны дугаар *
                </label>
                <input
                  id="xm-phone"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="88001122"
                  className="cute-input"
                />
              </div>
            </div>

            <div>
              <label htmlFor="xm-email" style={{ display: "block", fontSize: 12.5, fontWeight: 700, marginBottom: 6 }}>
                Имэйл (заавал биш)
              </label>
              <input
                id="xm-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="cute-input"
              />
            </div>

            {!activeZone.isPickup && (
              <>
                <div>
                  <label htmlFor="xm-district" style={{ display: "block", fontSize: 12.5, fontWeight: 700, marginBottom: 6 }}>
                    Дүүрэг
                  </label>
                  <select
                    id="xm-district"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="cute-input"
                  >
                    <option value="Сүхбаатар дүүрэг">Сүхбаатар дүүрэг</option>
                    <option value="Чингэлтэй дүүрэг">Чингэлтэй дүүрэг</option>
                    <option value="Баянзүрх дүүрэг">Баянзүрх дүүрэг</option>
                    <option value="Хан-Уул дүүрэг">Хан-Уул дүүрэг</option>
                    <option value="Баянгол дүүрэг">Баянгол дүүрэг</option>
                    <option value="Сонгинохайрхан дүүрэг">Сонгинохайрхан дүүрэг</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="xm-address" style={{ display: "block", fontSize: 12.5, fontWeight: 700, marginBottom: 6 }}>
                    Дэлгэрэнгүй хаяг *
                  </label>
                  <textarea
                    id="xm-address"
                    required
                    rows={3}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Хороо, байр, орц, давхар, тоот..."
                    className="cute-input"
                  />
                </div>
              </>
            )}

            <div>
              <label htmlFor="xm-note" style={{ display: "block", fontSize: 12.5, fontWeight: 700, marginBottom: 6 }}>
                Нэмэлт тэмдэглэл
              </label>
              <input
                id="xm-note"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Хүргэлтийн нэмэлт хүсэлт..."
                className="cute-input"
              />
            </div>
          </div>

          {/* 3. Payment Method (Honest Pending Status) */}
          <div
            style={{
              background: "#FFFFFF",
              border: "1.5px solid var(--line-soft)",
              borderRadius: 26,
              padding: 22,
              display: "grid",
              gap: 12,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 800, fontSize: 15 }}>
              <ShieldCheck size={18} color="var(--berry)" /> 3. Төлбөрийн хэлбэр
            </div>

            <label
              style={{
                display: "flex",
                gap: 10,
                padding: 14,
                borderRadius: 18,
                border:
                  paymentMode === "qpay_pending_admin_setup"
                    ? "2px solid var(--berry)"
                    : "1.5px solid var(--line-strong)",
                background:
                  paymentMode === "qpay_pending_admin_setup" ? "#FFF2F7" : "#FFFFFF",
                cursor: "pointer",
              }}
            >
              <input
                type="radio"
                name="paymentMode"
                checked={paymentMode === "qpay_pending_admin_setup"}
                onChange={() => setPaymentMode("qpay_pending_admin_setup")}
                style={{ marginTop: 3 }}
              />
              <div>
                <div style={{ fontSize: 14, fontWeight: 800 }}>QPay нэхэмжлэх (Төлбөр хүлээгдэх төлөв)</div>
                <div style={{ fontSize: 12.5, color: "var(--cocoa-soft)", marginTop: 3 }}>
                  Захиалга «Төлбөр хүлээгдэж байна» төлөвт бүртгэгдэнэ. QPay шууд QR холболт erxes
                  3.0 админ тохиргоо хийгдсэний дараа идэвхжинэ.
                </div>
              </div>
            </label>

            <label
              style={{
                display: "flex",
                gap: 10,
                padding: 14,
                borderRadius: 18,
                border:
                  paymentMode === "bank_transfer_pending"
                    ? "2px solid var(--berry)"
                    : "1.5px solid var(--line-strong)",
                background:
                  paymentMode === "bank_transfer_pending" ? "#FFF2F7" : "#FFFFFF",
                cursor: "pointer",
              }}
            >
              <input
                type="radio"
                name="paymentMode"
                checked={paymentMode === "bank_transfer_pending"}
                onChange={() => setPaymentMode("bank_transfer_pending")}
                style={{ marginTop: 3 }}
              />
              <div>
                <div style={{ fontSize: 14, fontWeight: 800 }}>Дансаар шилжүүлэх (Захиалга бүртгэх)</div>
                <div style={{ fontSize: 12.5, color: "var(--cocoa-soft)", marginTop: 3 }}>
                  {STORE_CONFIG.paymentRule}
                </div>
              </div>
            </label>
          </div>
        </div>

        {/* Right: Order Summary */}
        <div
          style={{
            background: "#FFFFFF",
            border: "2px solid var(--line-soft)",
            borderRadius: 28,
            padding: 24,
            boxShadow: "var(--shadow-card)",
            display: "grid",
            gap: 14,
            position: "sticky",
            top: 96,
          }}
        >
          <h2 className="font-playful" style={{ fontSize: 22, margin: 0 }}>
            Таны захиалга
          </h2>

          <div style={{ display: "grid", gap: 10, maxHeight: 280, overflowY: "auto" }}>
            {cart.map((item) => (
              <div
                key={`${item.productId}-${item.variantId || "base"}`}
                style={{ display: "flex", gap: 10, alignItems: "center" }}
              >
                <div
                  style={{
                    position: "relative",
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    overflow: "hidden",
                    background: "#FFF4F8",
                    flexShrink: 0,
                  }}
                >
                  {item.image && (
                    <Image src={item.image} alt={item.name} fill sizes="48px" style={{ objectFit: "cover" }} />
                  )}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {item.name}
                  </div>
                  <div className="font-price" style={{ fontSize: 12, color: "var(--cocoa-soft)" }}>
                    {item.quantity} × {formatMnt(item.unitPrice)}
                  </div>
                </div>
                <strong className="font-price" style={{ fontSize: 13 }}>
                  {formatMnt(item.unitPrice * item.quantity)}
                </strong>
              </div>
            ))}
          </div>

          <div style={{ display: "grid", gap: 8, paddingTop: 12, borderTop: "1.5px dashed var(--line-soft)", fontSize: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", color: "var(--cocoa-soft)" }}>
              <span>Барааны дүн</span>
              <span className="font-price">{formatMnt(subtotal)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", color: "var(--cocoa-soft)" }}>
              <span>Хүргэлт</span>
              <span className="font-price">{deliveryFee === 0 ? "Үнэгүй" : formatMnt(deliveryFee)}</span>
            </div>
            <div
              className="font-price"
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 19,
                fontWeight: 800,
                paddingTop: 10,
                borderTop: "1.5px dashed var(--line-strong)",
              }}
            >
              <span>Нийт</span>
              <span style={{ color: "var(--berry)" }}>{formatMnt(total)}</span>
            </div>
          </div>

          {error && (
            <div
              style={{
                padding: 12,
                borderRadius: 14,
                background: "#FFE4EE",
                color: "var(--berry-dark)",
                fontSize: 13,
                display: "flex",
                gap: 8,
                alignItems: "center",
              }}
            >
              <AlertCircle size={16} /> {error}
            </div>
          )}

          <button type="submit" className="btn-jelly btn-jelly-pink" style={{ width: "100%", minHeight: 50 }}>
            <CheckCircle2 size={16} /> Захиалга бүртгэх ({formatMnt(total)})
          </button>

          <div style={{ fontSize: 11.5, color: "var(--cocoa-soft)", lineHeight: 1.55 }}>
            {STORE_CONFIG.paymentRule} Лавлах: {STORE_CONFIG.phone}
          </div>
        </div>
      </form>
    </div>
  );
}
