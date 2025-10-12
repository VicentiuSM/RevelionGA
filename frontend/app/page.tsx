"use client";
import { useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  // 🧠 Track vizite (doar o dată la 6h)
  useEffect(() => {
    try {
      const key = "ga_visit_v1";
      const ttl = 6 * 60 * 60 * 1000; // 6 ore
      const prev = localStorage.getItem(key);
      if (prev && Date.now() - JSON.parse(prev).t < ttl) return;

      const payload = {
        path: window.location.pathname + window.location.search,
        referrer: document.referrer || null,
        ua: navigator.userAgent,
        utm: new URLSearchParams(window.location.search).toString() || null,
        sessionId:
          sessionStorage.getItem("sess_id") ||
          Math.random().toString(36).substring(2, 10),
      };
      sessionStorage.setItem("sess_id", payload.sessionId);

      fetch("/api/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }).catch(() => {});

      localStorage.setItem(key, JSON.stringify({ t: Date.now() }));
    } catch (err) {
      console.warn("Track err", err);
    }
  }, []);

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center bg-black text-center overflow-hidden">
      {/* Fundal + artificii */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,#1a1a1a,black)] z-0" />
      <div className="absolute inset-0 overflow-hidden z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover opacity-20"
        >
          <source src="/fireworks.mp4" type="video/mp4" />
        </video>
      </div>

      {/* LOGO TEXT ANIMAT */}
      <div className="relative z-10 flex flex-col items-center justify-center px-6 pt-24 md:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <Image
            src="/gradinaascunsa.png"
            alt="Grădina Ascunsă Logo"
            width={400}
            height={130}
            priority
            className="drop-shadow-[0_0_25px_rgba(255,215,0,0.6)]"
          />
        </motion.div>
      </div>

      {/* Subtitlu */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 1 }}
        className="text-gray-300 max-w-2xl mx-auto mt-8 leading-relaxed z-10"
      >
        Eveniment exclusiv de Revelion · Muzică live · Fine dining · Artificii spectaculoase <br />
        Locurile sunt limitate.
      </motion.p>

      {/* Butoane CTA */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4 }}
        className="flex flex-wrap justify-center gap-6 mt-10 z-10"
      >
        {/* 🔁 Inversate: meniul e primul, rezervarea al doilea */}
        <Link
          href="/menu"
          className="bg-yellow-400 hover:bg-yellow-300 text-black px-8 py-3 rounded-full font-semibold shadow-lg transition transform hover:scale-105"
        >
          Vezi Meniul
        </Link>
        <Link
          href="/rezervare"
          className="border border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black px-8 py-3 rounded-full font-semibold transition transform hover:scale-105"
        >
          Rezervă Masa
        </Link>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 text-gray-500 text-sm"
      >
        Derulează pentru mai multe ↓
      </motion.div>

      {/* ====== SECTIUNEA ARTIȘTI LIVE ====== */}
      <section className="relative z-10 mt-32 w-full py-20 px-6 bg-black/60 border-t border-yellow-500/20 backdrop-blur-md">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-5xl font-playfair text-yellow-400 mb-8 text-center"
        >
          Muzică Live · Energie Autentică
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-gray-300 max-w-3xl mx-auto text-center text-lg leading-relaxed mb-12"
        >
          O seară de poveste cu{" "}
          <span className="text-yellow-400 font-semibold">Formația Mușatinii</span> și
          invitatul special{" "}
          <span className="text-yellow-400 font-semibold">Emilia Ghinescu</span>. <br />
          Muzică live, DJ, meniu rafinat și atmosferă de neuitat la{" "}
          <span className="text-yellow-400 font-semibold">Grădina Ascunsă</span>.
        </motion.p>

        <div className="flex flex-col items-center justify-center">
          <motion.img
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            src="/reclama.jpeg"
            alt="Revelion 2026 - Grădina Ascunsă"
            className="rounded-2xl shadow-[0_0_40px_rgba(255,215,0,0.3)] w-full max-w-3xl"
          />
          <p className="text-gray-400 mt-6 text-center text-sm md:text-base leading-relaxed max-w-2xl">
            <span className="text-yellow-400 font-semibold">31 Decembrie 2025</span> ·
            Ora 20:00 · Locație selectă: Sălcioara, Dâmbovița <br />
            <span className="text-yellow-400 font-semibold">550 lei/pers.</span> ·{" "}
            <span className="text-yellow-400 font-semibold">300 lei/copil</span> (până la 14 ani)
          </p>
        </div>

        {/* Divider luminos */}
        <div className="w-32 h-[2px] bg-gradient-to-r from-transparent via-yellow-400 to-transparent opacity-70 mx-auto mt-16"></div>
      </section>

      {/* ====== SECTIUNEA DESPRE EVENIMENT ====== */}
      <section className="relative z-10 bg-black/60 border-t border-yellow-500/20 mt-32 w-full py-20 px-6 backdrop-blur-md">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-5xl font-playfair text-yellow-400 mb-8 text-center"
        >
          O Noapte de Neuitat
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-gray-300 max-w-3xl mx-auto text-center leading-relaxed mb-12"
        >
          La trecerea dintre ani,{" "}
          <span className="text-yellow-400 font-semibold">Grădina Ascunsă</span>{" "}
          se transformă într-un tărâm magic al eleganței și rafinamentului.
          Atmosfera boemă, muzica live și gastronomia de excepție creează
          cadrul perfect pentru a primi noul an sub cerul înstelat. ✨
        </motion.p>

        {/* Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-5xl mx-auto"
        >
          {[
            { icon: "🎶", text: "Muzică Live & DJ Set" },
            { icon: "🍾", text: "Open Bar Premium" },
            { icon: "🍽", text: "Meniu Gourmet" },
            { icon: "🎇", text: "Artificii la miezul nopții" },
            { icon: "📸", text: "Cabină Foto" },
            { icon: "🎭", text: "Animatori pentru Copii" },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-white/5 border border-yellow-500/20 rounded-2xl p-6 text-center backdrop-blur-md hover:shadow-[0_0_25px_rgba(255,215,0,0.2)] transition"
            >
              <div className="text-3xl mb-2">{item.icon}</div>
              <p className="text-gray-200 text-sm">{item.text}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA final */}
        <div className="text-center mt-16">
          <Link
            href="/rezervare"
            className="inline-block bg-yellow-400 hover:bg-yellow-300 text-black px-10 py-4 rounded-full font-semibold shadow-lg transition transform hover:scale-105 hover:shadow-[0_0_25px_rgba(255,215,0,0.3)]"
          >
            Rezervă-ți Locul Acum
          </Link>
        </div>
      </section>
    </main>
  );
}
