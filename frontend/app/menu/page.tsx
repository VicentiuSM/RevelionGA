"use client";
import { motion } from "framer-motion";

export default function Meniu() {
  const sections = [
    {
      title: "🥂 Starter",
      desc: "Selecție rafinată de gustări reci și calde pentru un început spectaculos.",
      items: [
        "Tartă Saint Jack cu cremă de avocado și creveți",
        "Crochetă cu brânză de capră și Panko",
        "Grisine cu Prosciutto",
        "Inel de calamar pane",
        "Foie Gras mousse cu chutney de smochine",
        "Frigăruie cherry cu mozzarella și pudră de migdale",
        "Emmentaler cu struguri",
        "Gyoza de porc cu susan",
        "Măsline verzi marinate cu fenicul și rodie",
        "Choux cu cremă de păstrăv afumat și coacăze roșii",
        "Struguri înveliți în gorgonzola și crustă de cocos",
      ],
    },
    {
      title: "🐟 Pește",
      desc: "Delicatețea mării reinterpretată cu rafinament.",
      items: [
        "File de șalău în crustă Tempura",
        "Sos Olandez cu piper roșu Sichuan",
        "Legume sote aromate",
      ],
    },
    {
      title: "🥩 Friptură",
      desc: "Arome bogate și texturi perfecte pentru o experiență culinară desăvârșită.",
      items: [
        "Ruladă de curcan cu roșii uscate",
        "Ceafă de porc Slow Cooker cu sos de trufe Trivelli",
        "Ghebe și cartofi gratinați",
        "Inele de ceapă pane",
        "Salată mix garnish",
      ],
    },
    {
      title: "🥤 Soft Drinks",
      desc: "Răcoritoare fine pentru un echilibru perfect între gust și prospețime.",
      items: [
        "Apă plată și minerală Nazzuro",
        "Pepsi Cola 0.33l (doză) · Mirinda 0.33l (doză) · 7Up 0.33l (doză)",
        "Suc Natural Tymbark de Piersici",
        "Ceai: Lămâie · Fructe · Negru · Verde",
        "Espresso",
      ],
      isBautura: true,
    },
    {
      title: "🍸 Băuturi Alcoolice",
      desc: "Selecție premium de băuturi spirtoase pentru o seară de neuitat.",
      items: [
        "Whisky Johnnie Walker Red Label · Jack Daniel’s",
        "Vodka Absolut · Vodka Finlandia",
        "Cremă de Whisky · Aperol · Campari",
        "Gin Wembley · Martini Alb · Martini Roșu",
      ],
      isBautura: true,
    },
    {
      title: "🍷 Vinuri & Șampanie",
      desc: "Arome elegante, alese cu grijă pentru a completa perfect preparatele serii.",
      items: [
        "Alb Sec – Aerosoli Fetească Regală 0.75L",
        "Rose Sec – Aerosoli Fetească Neagră & Pinot Noir 0.75L",
        "Șampanie premium pentru miezul nopții",
      ],
      isBautura: true,
    },
    {
      title: "🍹 Cocktailuri Alcoolice",
      desc: "Mixuri clasice reinterpretate pentru rafinamentul serii.",
      items: [
        "Aperol Spritz – Aperol, Prosecco, apă minerală",
        "Hugo – Prosecco, apă minerală, sirop de soc, fresh lime, mentă",
        "Campari Orange – Campari, suc de portocale, gheață",
        "Mojito – Rom, zahăr brun, apă minerală, mentă, lime",
        "Pina Colada – Rom, suc de ananas, cremă de nucă de cocos",
      ],
      isBautura: true,
    },
    {
      title: "🍹 Cocktailuri Non-Alcoolice",
      desc: "Răsfăț pentru toți oaspeții – colorate, parfumate și fresh.",
      items: [
        "Melon Ball – lichior de pepene galben, suc de portocale",
        "Wild Strawberries – suc de portocale, suc de piersică, grenadine",
        "Summer Kiss – suc de portocale, apă tonică, grenadine",
        "Green Apple – suc de mere verzi, lime, sirop Blue Curacao",
        "Hugo Less – sirop de soc, sirop lime, Sprite",
      ],
      isBautura: true,
    },
  ];

  return (
    <main className="relative min-h-screen bg-black text-white overflow-hidden">
      {/* Fundal elegant cu efect luminos */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,#1a1a1a,black)] z-0" />
      <div className="absolute inset-0 overflow-hidden opacity-15">
        <video autoPlay muted loop playsInline className="w-full h-full object-cover">
          <source src="/sparkle.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Titlu principal */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 py-20">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-6xl font-playfair text-center text-yellow-400 mb-6 drop-shadow-[0_0_15px_rgba(255,215,0,0.3)]"
        >
          Meniul Festiv de Revelion 2026
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="text-center text-gray-400 max-w-2xl mx-auto mb-16 leading-relaxed"
        >
          Răsfață-ți simțurile într-o seară magică la{" "}
          <span className="text-yellow-400 font-semibold">Grădina Ascunsă</span>, unde
          gastronomia fină se îmbină cu eleganța și bucuria sărbătorii.
        </motion.p>

        {/* Secțiuni meniu */}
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
              <h2 className="text-2xl font-playfair text-yellow-400 mb-2 text-center">
                {section.title}
              </h2>
              {section.desc && (
                <p className="text-sm text-gray-400 text-center mb-4 italic">
                  {section.desc}
                </p>
              )}
              <ul className="space-y-2 text-gray-300 text-sm md:text-base">
                {section.items.map((item, j) => (
                  <li
                    key={j}
                    className="border-b border-white/10 pb-2 hover:text-yellow-300 transition-colors"
                  >
                    {item}
                  </li>
                ))}
              </ul>

              {/* 🟡 Etichetă “Conform meniului” doar pentru secțiunile de băuturi */}
              {section.isBautura && (
                <div className="mt-6 text-center">
                  <div className="w-24 h-[2px] bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto mb-3 opacity-90 animate-pulse" />
                  <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 1 }}
                    className="text-yellow-300 font-semibold italic text-sm tracking-wide drop-shadow-[0_0_6px_rgba(255,215,0,0.8)] animate-pulse"
                  >
                    ✨ Conform meniului ✨
                  </motion.p>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Divider final + note */}
        <div className="w-32 h-[2px] bg-gradient-to-r from-transparent via-yellow-400 to-transparent opacity-70 mx-auto mt-16"></div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-center mt-10 text-gray-400 text-sm leading-relaxed"
        >
          *Meniul include toate băuturile menționate. <br />
          *Serviciul de ospătari, decorul festiv și focul de artificii sunt incluse în preț.
        </motion.div>
      </div>
    </main>
  );
}
