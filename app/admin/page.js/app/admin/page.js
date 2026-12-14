"use client";
import { useState, useEffect } from "react";

export default function Admin() {
  const [s, setS] = useState(null);
  const [pass, setPass] = useState("");
  const [ok, setOk] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("boitoi-settings");
    setS(saved ? JSON.parse(saved) : { title: "কথা বলার সাহস", subtitle: "ভয়কে জয় করার ১০টি কৌশল", price: "99", oldPrice: "199", desc: "ক্লাসে, ভাইভায়, মিটিংয়ে - সবার সামনে কথা বলতে ভয় লাগে? এই বইটা আপনার ভয়কে সাহসে বদলে দিবে।", cover: "/cover.jpg", paymentLink: "", whatsapp: "8801700000000", points: [] });
  }, []);

  if (!ok) return (
    <div style={{ maxWidth: 400, margin: "100px auto", padding: 20, fontFamily: "sans-serif", textAlign: "center" }}>
      <h2>Admin Login</h2>
      <input type="password" placeholder="পাসওয়ার্ড: 1234" value={pass} onChange={e => setPass(e.target.value)} style={{ width: "100%", padding: 12, marginBottom: 10 }} />
      <button onClick={() => pass === "1234" ? setOk(true) : alert("ভুল পাসওয়ার্ড")} style={{ width: "100%", padding: 12, background: "#111", color: "#fff", border: 0 }}>Login</button>
    </div>
  );
  if (!s) return <p>Loading...</p>;

  const save = () => { localStorage.setItem("boitoi-settings", JSON.stringify(s)); alert("সেভ হয়ে গেছে! এখন হোমপেজে গিয়ে দেখো"); };
  const handleCover = (e) => {
    const file = e.target.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setS({ ...s, cover: reader.result });
    reader.readAsDataURL(file);
  };

  const inputStyle = { width: "100%", padding: 10, marginBottom: 10, boxSizing: "border-box" };
  return (
    <div style={{ maxWidth: 600, margin: "0 auto", padding: 20, fontFamily: "sans-serif" }}>
      <h1>BoiToi Admin Panel</h1>
      <label>বইয়ের নাম</label><input value={s.title} onChange={e => setS({ ...s, title: e.target.value })} style={inputStyle} />
      <label>সাব-টাইটেল</label><input value={s.subtitle} onChange={e => setS({ ...s, subtitle: e.target.value })} style={inputStyle} />
      <label>দাম (টাকা)</label><input value={s.price} onChange={e => setS({ ...s, price: e.target.value })} style={inputStyle} />
      <label>আগের দাম</label><input value={s.oldPrice} onChange={e => setS({ ...s, oldPrice: e.target.value })} style={inputStyle} />
      <label>ডেসক্রিপশন</label><textarea value={s.desc} onChange={e => setS({ ...s, desc: e.target.value })} rows={4} style={inputStyle} />
      <label>বইয়ের কভার আপলোড</label><input type="file" accept="image/*" onChange={handleCover} style={inputStyle} />
      {s.cover && <img src={s.cover} style={{ width: 120, borderRadius: 8, marginBottom: 10 }} />}
      <label>UddoktaPay পেমেন্ট লিংক (পরে বসাবা)</label><input value={s.paymentLink} placeholder="https://pay.uddoktapay.com/..." onChange={e => setS({ ...s, paymentLink: e.target.value })} style={inputStyle} />
      <label>WhatsApp নাম্বার (8801... দিয়ে)</label><input value={s.whatsapp} onChange={e => setS({ ...s, whatsapp: e.target.value })} style={inputStyle} />
      <button onClick={save} style={{ width: "100%", padding: 14, background: "#00a854", color: "#fff", border: 0, borderRadius: 8, fontWeight: "bold" }}>সেভ করুন</button>
      <a href="/" style={{ display: "block", textAlign: "center", marginTop: 12 }}>হোমপেজ দেখুন</a>
    </div>
  );
}
