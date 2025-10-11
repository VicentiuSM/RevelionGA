"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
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
        Eveniment exclusiv de Revelion · Muzică live · Fine dining · Artificii
        spectaculoase <br /> Locurile sunt limitate.
      </motion.p>

      {/* Butoane CTA */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.4 }}
        className="flex flex-wrap justify-center gap-6 mt-10 z-10"
      >
        <Link
          href="/rezervare"
          className="bg-yellow-400 hover:bg-yellow-300 text-black px-8 py-3 rounded-full font-semibold shadow-lg transition transform hover:scale-105"
        >
          Rezervă Masa
        </Link>
        <Link
          href="/menu"
          className="border border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black px-8 py-3 rounded-full font-semibold transition transform hover:scale-105"
        >
          Vezi Meniul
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
          La trecerea dintre ani, <span className="text-yellow-400 font-semibold">Grădina Ascunsă</span>
          se transformă într-un tărâm magic al eleganței și rafinamentului.
          Atmosfera boemă, muzica live și gastronomia de excepție creează
          cadrul perfect pentru a primi noul an sub cerul înstelat. ✨
        </motion.p>

        {/* Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
        >
          {[
            { icon: "🎶", text: "Muzică Live & DJ Set" },
            { icon: "🍾", text: "Open Bar Premium" },
            { icon: "🍽", text: "Meniu Gourmet" },
            { icon: "🎇", text: "Artificii la miezul nopții" },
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
