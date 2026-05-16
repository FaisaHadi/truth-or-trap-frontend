"use client";

import Link from "next/link";
import { LogIn, Play, Users, Vote, MessageSquare, Trophy } from "lucide-react";

const steps = [
  { icon: Users, title: "Masuk Room", copy: "Buat room atau gabung ke sesi teman." },
  { icon: MessageSquare, title: "Diskusi Tim", copy: "Chat real-time untuk membaca situasi cerita." },
  { icon: Vote, title: "Voting", copy: "Keputusan mayoritas mengubah alur cerita." },
  { icon: Trophy, title: "Ending", copy: "Setiap jalur punya konsekuensi dan skor." },
];

export default function LandingPage() {
  return (
    <main className="page-shell">
      <div className="neo-container">
        {/* ✅ FIX: Navigation responsive */}
        <nav className="neo-nav">
          <Link href="/" className="brand-font" style={{ fontSize: "clamp(20px, 5vw, 24px)", textDecoration: "none" }}>
            TRUTH OR TRAP
          </Link>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <Link href="/login" className="btn btn-ghost btn-sm"><LogIn size={16} /> Login</Link>
            <Link href="/register" className="btn btn-primary btn-sm"><Play size={16} /> Main</Link>
          </div>
        </nav>

        {/* ✅ FIX: Hero section responsive padding */}
        <section className="neo-card" style={{ padding: "clamp(16px, 4vw, 28px)", background: "var(--c-blue)" }}>
          <span className="neo-badge yellow">Interactive storytelling multiplayer</span>
          <h1 className="brand-font" style={{ fontSize: "clamp(32px, 9vw, 104px)", lineHeight: .92, margin: "20px 0" }}>
            PILIHANMU MENENTUKAN ENDING.
          </h1>
          {/* ✅ FIX: Paragraph responsive width and font size */}
          <p style={{ maxWidth: "100%", fontSize: "clamp(16px, 4vw, 20px)", fontWeight: 800 }}>
            Masuk ke cerita investigasi, debat dengan tim lewat chat real-time, lalu ambil keputusan bersama memakai voting.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 24 }}>
            <Link href="/register" className="btn btn-primary btn-lg"><Play size={20} /> Mulai Game</Link>
            <Link href="/login" className="btn btn-ghost btn-lg"><LogIn size={20} /> Sudah Punya Akun</Link>
          </div>
        </section>

        {/* ✅ FIX: Feature grid responsive - reduced minmax from 220px to 160px */}
        <section className="neo-grid feature-grid" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", marginTop: 26 }}>
          {steps.map((item, index) => {
            const Icon = item.icon;
            const colors = ["var(--c-green)", "var(--c-pink)", "var(--c-primary-soft)", "var(--c-violet)"];
            return (
              <article key={item.title} className="stat-tile" style={{ background: colors[index] }}>
                <Icon size={30} />
                <h2 className="brand-font" style={{ fontSize: "clamp(18px, 4vw, 20px)", margin: "12px 0 6px" }}>{item.title}</h2>
                <p style={{ margin: 0, fontWeight: 800, fontSize: "clamp(13px, 3vw, 16px)" }}>{item.copy}</p>
              </article>
            );
          })}
        </section>
      </div>
    </main>
  );
}
