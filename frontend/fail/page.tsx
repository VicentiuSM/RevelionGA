"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function FailPage() {
  return (
    <main className="relative flex flex-col items-center justify-center min-h-screen bg-black text-white text-center overflow-hidden">
      {/* Fundal video subtil */}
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

      {/* Card central */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 bg-white/10 backdrop-blur-md border border-red-500/30 rounded-2xl p-10 shadow-[0_0_25px_rgba(255,0,0,0.2)] max-w-md mx-auto"
      >
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-4xl font-playfair text-red-400 mb-4"
        >
          Plata eșuată ❌
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-gray-300 leading-relaxed"
        >
          Din păcate, tranzacția nu a fost finalizată.
          <br /> Poți încerca din nou sau contactează echipa{" "}
          <span className="text-yellow-400 font-semibold">Grădina Ascunsă</span>.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-8 flex flex-col items-center gap-4"
        >
          <Link
            href="/rezervare"
            className="inline-block px-8 py-3 rounded-full border border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black font-semibold shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(255,215,0,0.3)]"
          >
            Încearcă din nou
          </Link>

          <Link
            href="/contact"
            className="text-sm text-gray-400 hover:text-yellow-400 transition"
          >
            Ai nevoie de ajutor?
          </Link>
        </motion.div>
      </motion.div>

      {/* Particule decorative */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/3 left-1/4 w-2 h-2 bg-red-500 rounded-full opacity-70 animate-ping"></div>
        <div className="absolute bottom-1/4 right-1/3 w-2 h-2 bg-yellow-400 rounded-full opacity-60 animate-ping delay-700"></div>
      </div>
    </main>
  );
}
