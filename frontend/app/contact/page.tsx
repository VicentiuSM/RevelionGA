"use client";
import { motion } from "framer-motion";

export default function ContactPage() {
  return (
    <main className="relative min-h-screen bg-black text-white overflow-hidden">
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

      {/* Conținut */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-6xl font-playfair text-gold text-center mb-16"
        >
          Contact & Locație
        </motion.h1>

        {/* Informații de contact */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-20"
        >
          <div className="bg-white/5 border border-yellow-500/30 rounded-2xl p-6 text-center backdrop-blur-md hover:shadow-[0_0_25px_rgba(255,215,0,0.2)] transition">
            <h2 className="text-xl text-gold mb-2 font-playfair">📍 Adresă</h2>
            <p className="text-gray-300">
              DJ722, Sălcioara 137410, Dâmbovița <br />
              <span className="text-yellow-400 text-sm">(aprox. 45 min de București)</span>
            </p>
          </div>

          <div className="bg-white/5 border border-yellow-500/30 rounded-2xl p-6 text-center backdrop-blur-md hover:shadow-[0_0_25px_rgba(255,215,0,0.2)] transition">
            <h2 className="text-xl text-gold mb-2 font-playfair">☎️ Telefon</h2>
            <p className="text-gray-300">
              <a href="tel:+40753221222" className="hover:text-yellow-400 transition">
                +40 753 221 222
              </a>
              <br />
              Luni – Duminică: 10:00 – 22:00
            </p>
          </div>

          <div className="bg-white/5 border border-yellow-500/30 rounded-2xl p-6 text-center backdrop-blur-md hover:shadow-[0_0_25px_rgba(255,215,0,0.2)] transition">
            <h2 className="text-xl text-gold mb-2 font-playfair">📩 Email</h2>
            <p className="text-gray-300">
              <a href="mailto:rezervari@gradinaascunsa.ro" className="hover:text-yellow-400 transition">
                rezervari@gradinaascunsa.ro
              </a>
            </p>
          </div>
        </motion.div>

        {/* Hartă Google cu efect cinematic */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="rounded-2xl overflow-hidden border border-yellow-500/30 shadow-[0_0_25px_rgba(255,215,0,0.1)] mb-12"
        >
          <motion.iframe
            initial={{ scale: 1.05 }}
            whileInView={{ scale: 1 }}
            transition={{ duration: 4, ease: "easeOut" }}
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2837.7085045153664!2d25.7492506!3d44.7206395!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40b231b7b1be8b2b%3A0x2b2f373d3a1d55b!2sDJ722%2C%20S%C4%83lcioara%20137410!5e0!3m2!1sro!2sro!4v1728651437000!5m2!1sro!2sro"
            style={{ border: 0 }}
            width="100%"
            height="450"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="w-full filter grayscale-[40%] brightness-[90%] contrast-[105%]"
          ></motion.iframe>
        </motion.div>

        {/* Buton Deschide în Maps */}
        <div className="text-center mb-16">
          <a
            href="https://www.google.com/maps?q=DJ722,+Sălcioara+137410,+Dâmbovița"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-yellow-400 hover:bg-yellow-300 text-black px-8 py-3 rounded-full font-semibold shadow-lg transition transform hover:scale-105 hover:shadow-[0_0_25px_rgba(255,215,0,0.3)]"
          >
            📍 Deschide în Google Maps
          </a>
        </div>

        {/* Formular de contact */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-2xl mx-auto bg-white/5 border border-yellow-500/30 rounded-2xl p-8 backdrop-blur-md shadow-[0_0_20px_rgba(255,215,0,0.1)]"
        >
          <h2 className="text-2xl font-playfair text-gold text-center mb-6">
            Trimite-ne un mesaj
          </h2>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Mulțumim pentru mesaj! Revenim cât mai curând 💛");
            }}
            className="space-y-5"
          >
            <input
              type="text"
              required
              placeholder="Nume complet"
              className="w-full bg-white/10 border border-white/20 text-white p-3 rounded-md focus:border-yellow-400 outline-none transition"
            />
            <input
              type="email"
              required
              placeholder="Email"
              className="w-full bg-white/10 border border-white/20 text-white p-3 rounded-md focus:border-yellow-400 outline-none transition"
            />
            <textarea
              required
              placeholder="Mesajul tău..."
              rows={4}
              className="w-full bg-white/10 border border-white/20 text-white p-3 rounded-md focus:border-yellow-400 outline-none transition"
            ></textarea>
            <div className="text-center">
              <button
                type="submit"
                className="bg-yellow-400 hover:bg-yellow-300 text-black px-10 py-3 rounded-full font-semibold shadow-lg transition transform hover:scale-105"
              >
                Trimite Mesajul
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </main>
  );
}
