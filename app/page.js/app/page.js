"use client";
import { useEffect, useState } from "react";

const DEFAULT = {
  title: "কথা বলার সাহস",
  subtitle: "ভয়কে জয় করার ১০টি কৌশল",
  price: "99",
  oldPrice: "199",
  desc: "ক্লাসে, ভাইভায়, মিটিংয়ে - সবার সামনে কথা বলতে ভয় লাগে? এই বইটা আপনার ভয়কে সাহসে বদলে দিবে।",
  cover: "/cover.jpg",
  paymentLink: "",
  whatsapp: "8801846693725",
  points: ["ক্লাসে কথা বলার ভয় দূর করার উপায়", "ভাইভা বোর্ডে আত্মবিশ্বাসী থাকার কৌশল", "সবার সামনে কথা বলার ১০টি সিক্রেট", "নার্ভাসনেস কন্ট্রোল করার ৫ মিনিটের টেকনিক"]
};

export default function Home() {
  const [s, setS] = useState(DEFAULT);
  useEffect(() => {
    const saved = localStorage.getItem("boitoi-settings");
    if (saved) setS(JSON.parse(saved));
  }, []);

  const buyNow = () => {
    if (s.paymentLink) window.location.href = s.paymentLink;
    else window.open(`https://wa.me/${s.whatsapp}?text=${encodeURIComponent(`আমি "${s.title}" বইটি কিনতে চাই। দাম ${s.price} টাকা`)}`, "_blank");
  };

  return (
    <div style={{ fontFamily: "sans-serif", background: "#fff", color: "#111" }}>
      <div style={{ display: "flex", justifyContent: "space-between", padding: "16px 20px", maxWidth: 1000, margin: "0 auto" }}>
        <b style={{ fontSize: 20 }}>📚 BoiToi<span style={{ color: "#e2136e" }}>.xyz</span></b>
        <button onClick={buyNow} style={{ background: "#111", color: "#fff", border: 0, padding: "10px 18px", borderRadius: 99, fontWeight: "bold" }}>এখনই কিনুন</button>
      </div>
      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "20px", display: "flex", gap: 30, flexWrap: "wrap", alignItems: "center" }}>
        <div style={{ flex: 1, minWidth: 280 }}>
          <span style={{ background: "#ffe4ef", color: "#e2136e", padding: "6px 12px", borderRadius: 99, fontSize: 13, fontWeight: "bold" }}>🔥 ১২০০+ জন পড়েছে</span>
          <h1 style={{ fontSize: 42, lineHeight: 1.1, margin: "14px 0" }}>{s.title}</h1>
          <p style={{ fontSize: 18, color: "#555" }}>{s.subtitle}</p>
          <p style={{ color: "#555", lineHeight: 1.6 }}>{s.desc}</p>
          <div style={{ margin: "16px 0" }}><span style={{ fontSize: 32, fontWeight: "bold" }}>{s.price} টাকা</span> <s style={{ color: "#999", marginLeft: 8 }}>{s.oldPrice} টাকা</s> <span style={{ background: "#00a854", color: "#fff", padding: "4px 8px", borderRadius: 6, fontSize: 12, marginLeft: 8 }}>50% OFF</span></div>
          <button onClick={buyNow} style={{ width: "100%", padding: 16, background: "#e2136e", color: "#fff", border: 0, borderRadius: 12, fontSize: 18, fontWeight: "bold" }}>📕 বইটি কিনুন - {s.price} টাকা</button>
          <p style={{ fontSize: 13, color: "#777", textAlign: "center" }}>✅ সাথে সাথে ডাউনলোড লিংক পাবেন • বিকাশ / নগদ / রকেট</p>
        </div>
        <div style={{ flex: 1, minWidth: 280, textAlign: "center" }}>
          <img src={s.cover} alt={s.title} style={{ width: "100%", maxWidth: 320, borderRadius: 16, boxShadow: "0 20px 40px rgba(0,0,0,0.2)" }} />
        </div>
      </div>
      <div style={{ maxWidth: 1000, margin: "30px auto", padding: "0 20px" }}>
        <h2>এই বইয়ে কি কি আছে?</h2>
        {s.points.map((p, i) => (<div key={i} style={{ background: "#f8f8f8", padding: 14, borderRadius: 10, marginBottom: 8 }}>✅ {p}</div>))}
      </div>
      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "0 20px 40px" }}>
        <h2>যারা পড়েছে তারা কি বলে?</h2>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <div style={{ flex: 1, minWidth: 200, background: "#fff8e1", padding: 16, borderRadius: 12 }}>⭐⭐⭐⭐⭐<br />"আগে ক্লাসে হাত তুলতে ভয় লাগতো, এখন প্রেজেন্টেশন দিই।" <br /><b>- রাকিব, ঢাকা</b></div>
          <div style={{ flex: 1, minWidth: 200, background: "#e8f5e9", padding: 16, borderRadius: 12 }}>⭐⭐⭐⭐⭐<br />"ভাইভার আগের রাতে এই বইটা পড়ছি, ভাইভা একদম ইজি লাগছে।" <br /><b>- মিম, চট্টগ্রাম</b></div>
        </div>
        <button onClick={buyNow} style={{ width: "100%", padding: 16, background: "#111", color: "#fff", border: 0, borderRadius: 12, fontSize: 17, fontWeight: "bold", marginTop: 20 }}>আমিও কিনতে চাই - {s.price} টাকা</button>
        <p style={{ textAlign: "center", fontSize: 12, color: "#999" }}>© 2026 BoiToi.xyz - All Rights Reserved</p>
      </div>
    </div>
  );
}
