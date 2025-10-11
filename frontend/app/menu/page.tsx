"use client";
import { motion } from "framer-motion";

export default function Meniu() {
  const sections = [
    {
      title: "🥂 Aperitiv",
      items: [
        "Canapele fine cu somon și cremă de brânză",
        "Ruladă de pui cu legume baby",
        "Mini quiche-uri cu spanac și brânză feta",
        "Platou tradițional: brânzeturi, prosciutto, măsline",
      ],
    },
    {
      title: "🍽 Fel Principal",
      items: [
        "Mușchi de vită în sos de vin roșu cu piure de trufe",
        "Somon la cuptor cu legume glazurate și sos de lămâie",
        "Cartofi fondan și mix de legume sote",
      ],
    },
    {
      title: "🍰 Desert",
      items: [
        "Mini pavlova cu fructe de pădure",
        "Tort mousse de ciocolată belgiană",
        "Macarons și praline artizanale",
      ],
    },
    {
      title: "🥤 Soft Drinks",
      items: [
        "Apă plată și minerală",
        "Sucuri naturale (portocale, mere, piersici)",
        "Coca-Cola, Fanta, Sprite",
      ],
    },
    {
      title: "🍸 Long Drinks & Cocktails",
      items: [
        "Cuba Libre · Vodka Tonic · Aperol Spritz",
        "Whiskey Cola · Gin Tonic · Hugo",
        "Campari Orange · Mojito Classic",
      ],
    },
    {
      title: "🍷 Vinuri & Șampanie",
      items: [
        "Vin alb sec – Sauvignon Blanc",
        "Vin roșu demisec – Merlot",
        "Vin rosé – Pinot Noir",
        "Șampanie brut premium pentru miezul nopții",
      ],
    },
  ];

  return (
    <main className="relative min-h-screen bg-black text-white overflow-hidden">
      {/* Fundal cu gradient + particule */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,#1a1a1a,black)] z-0" />
      <div className="absolute inset-0 overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover opacity-10"
        >
          <source src="/sparkle.mp4" type="video/mp4" />
        </video>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-20">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-6xl font-playfair text-center text-gold mb-16"
        >
          Meniul Festiv de Revelion 2026
        </motion.h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {sections.map((section, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/5 border border-yellow-500/30 rounded-2xl p-6 shadow-[0_0_20px_rgba(255,215,0,0.1)] backdrop-blur-md hover:shadow-[0_0_25px_rgba(255,215,0,0.3)] transition-all duration-300"
            >
              <h2 className="text-2xl font-playfair text-gold mb-4 text-center">
                {section.title}
              </h2>
              <ul className="space-y-2 text-gray-300 text-sm md:text-base">
                {section.items.map((item, j) => (
                  <li key={j} className="border-b border-white/10 pb-2">
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Note finale */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center mt-20 text-gray-400 text-sm leading-relaxed"
        >
          *Meniul include toate băuturile nealcoolice și alcoolice menționate. <br />
          *Serviciul de ospătari, decorul festiv și focul de artificii sunt incluse în preț.
        </motion.div>
      </div>
    </main>
  );
}
