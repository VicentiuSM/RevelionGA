"use client";
import { useState } from "react";
import { motion } from "framer-motion";

export default function Rezervare() {
  const [nume, setNume] = useState("");
  const [prenume, setPrenume] = useState("");
  const [email, setEmail] = useState("");
  const [telefon, setTelefon] = useState("");
  const [adulti, setAdulti] = useState<string>("");
  const [copii, setCopii] = useState<string>("0");
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const pretAdult = 550;
  const pretCopil = 300;
  const total =
    (parseInt(adulti) || 0) * pretAdult + (parseInt(copii) || 0) * pretCopil;

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    if (!nume.trim()) newErrors.nume = "Introdu numele";
    if (!prenume.trim()) newErrors.prenume = "Introdu prenumele";
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/))
      newErrors.email = "Email invalid";
    if (!telefon.match(/^0[0-9]{9}$/))
      newErrors.telefon = "Număr invalid (ex: 07xxxxxxxx)";
    if (!adulti || parseInt(adulti) < 1)
      newErrors.adulti = "Introdu cel puțin un adult";
    if (parseInt(copii) < 0) newErrors.copii = "Număr invalid";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      const response = await fetch("/api/rezervari", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nume,
          prenume,
          email,
          telefon,
          adulti: parseInt(adulti),
          copii: parseInt(copii),
          total,
        }),
      });

      const data = await response.json();
      if (data.ok) setSent(true);
      else alert("Eroare la trimiterea rezervării. Încearcă din nou.");
    } catch (err) {
      console.error("❌ Eroare:", err);
      alert("Eroare la conectare. Verifică conexiunea sau încearcă din nou.");
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center bg-black text-white text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="bg-white/10 backdrop-blur-md p-10 rounded-2xl border border-yellow-500/30 shadow-[0_0_20px_rgba(255,215,0,0.2)] max-w-md"
        >
          <h1 className="text-4xl font-playfair text-gold mb-4">
            Rezervarea a fost trimisă 🎉
          </h1>
          <p className="text-gray-300 leading-relaxed">
            Îți mulțumim, <span className="text-gold">{prenume}</span>! <br />
            Echipa{" "}
            <span className="text-gold font-semibold">Grădina Ascunsă</span> te
            va contacta telefonic pentru confirmare.
          </p>
          <a
            href="/"
            className="inline-block mt-8 px-8 py-3 rounded-full border border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black font-semibold transition-all hover:scale-105"
          >
            Înapoi la pagina principală
          </a>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-black text-white px-6 py-16">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="max-w-lg w-full bg-white/5 backdrop-blur-md p-8 rounded-2xl border border-yellow-500/30 shadow-[0_0_20px_rgba(255,215,0,0.2)]"
      >
        <h1 className="text-3xl md:text-4xl font-playfair text-gold text-center mb-8">
          Rezervă Masa pentru Revelion 2026
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          <FormInput label="Nume" value={nume} onChange={setNume} error={errors.nume} />
          <FormInput label="Prenume" value={prenume} onChange={setPrenume} error={errors.prenume} />
          <FormInput label="Email" type="email" value={email} onChange={setEmail} error={errors.email} />
          <FormInput label="Număr de telefon" type="tel" value={telefon} onChange={setTelefon} error={errors.telefon} />

          <FormInput
            label="Număr de adulți"
            type="number"
            min={0}
            value={adulti}
            onChange={setAdulti}
            error={errors.adulti}
            rightLabel="550 lei/persoană"
          />

          <FormInput
            label="Număr de copii (≤14 ani)"
            type="number"
            min={0}
            value={copii}
            onChange={setCopii}
            error={errors.copii}
            rightLabel="300 lei/copil"
          />

          <div className="text-center mt-6">
            <motion.p
              key={total}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="text-2xl font-semibold text-gold mt-4"
            >
              Total estimat: {total.toLocaleString("ro-RO")} lei
            </motion.p>
          </div>

          {/* 🟡 Nota despre avans */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 1 }}
            className="text-center mt-6 bg-white/5 border border-yellow-500/20 rounded-xl py-4 px-6 text-sm text-yellow-300 italic backdrop-blur-md shadow-[0_0_15px_rgba(255,215,0,0.1)]"
          >
            <p className="leading-relaxed">
              ✨ <span className="font-semibold text-yellow-400">Rezervarea devine valabilă</span> doar după achitarea unui{" "}
              <span className="font-semibold">avans de 50%</span>. <br />
              Diferența se poate achita până la{" "}
              <span className="font-semibold text-yellow-400">15 decembrie 2025 inclusiv</span>.
            </p>
          </motion.div>

          <div className="pt-8 text-center">
            <button
              type="submit"
              disabled={loading}
              className={`${
                loading
                  ? "bg-yellow-300 cursor-not-allowed"
                  : "bg-yellow-400 hover:bg-yellow-300"
              } text-black px-10 py-3 rounded-full font-semibold shadow-lg transition transform hover:scale-105`}
            >
              {loading ? "Se trimite..." : "Trimite rezervarea"}
            </button>
          </div>
        </form>
      </motion.div>
    </main>
  );
}

/* === COMPONENTA INPUT REUTILIZABILĂ === */
function FormInput({
  label,
  type = "text",
  value,
  onChange,
  error,
  min,
  rightLabel,
}: {
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  min?: number;
  rightLabel?: string;
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <label className="block text-sm text-gray-400">{label}</label>
        {rightLabel && <span className="text-yellow-400 text-xs">{rightLabel}</span>}
      </div>
      <input
        type={type}
        min={min}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full p-3 rounded-md bg-white/10 border ${
          error ? "border-red-500" : "border-white/20"
        } text-white focus:border-yellow-400 outline-none transition`}
      />
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
}
