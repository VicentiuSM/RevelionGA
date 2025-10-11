"use client";
import { useState } from "react";
import { motion } from "framer-motion";

export default function Rezervare() {
  const [nume, setNume] = useState("");
  const [prenume, setPrenume] = useState("");
  const [email, setEmail] = useState("");
  const [telefon, setTelefon] = useState("");
  const [adulti, setAdulti] = useState(1);
  const [copii, setCopii] = useState(0);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [loading, setLoading] = useState(false);

  const pretAdult = 550;
  const pretCopil = 300;
  const total = adulti * pretAdult + copii * pretCopil;

  // ✅ Validare form elegantă
  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!nume.trim()) newErrors.nume = "Introdu numele";
    if (!prenume.trim()) newErrors.prenume = "Introdu prenumele";
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/))
      newErrors.email = "Email invalid";
    if (!telefon.match(/^0[0-9]{9}$/))
      newErrors.telefon = "Număr invalid (ex: 07xxxxxxxx)";
    if (adulti < 1) newErrors.adulti = "Minim un adult";
    if (copii < 0) newErrors.copii = "Număr invalid";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert(
        `Rezervare confirmată pentru ${adulti} adult${adulti > 1 ? "i" : ""} și ${copii} copil${copii !== 1 ? "i" : ""}\nTotal: ${total.toLocaleString(
          "ro-RO"
        )} lei`
      );
      // TODO: trimite spre backend / Netopia redirect
    }, 1500);
  };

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
          {/* NUME */}
          <FormInput
            label="Nume"
            value={nume}
            onChange={setNume}
            error={errors.nume}
          />

          {/* PRENUME */}
          <FormInput
            label="Prenume"
            value={prenume}
            onChange={setPrenume}
            error={errors.prenume}
          />

          {/* EMAIL */}
          <FormInput
            label="Email"
            type="email"
            value={email}
            onChange={setEmail}
            error={errors.email}
          />

          {/* TELEFON */}
          <FormInput
            label="Număr de telefon"
            type="tel"
            value={telefon}
            onChange={setTelefon}
            error={errors.telefon}
          />

          {/* ADULTI */}
          <FormInput
            label="Număr de adulți"
            type="number"
            min={1}
            value={adulti.toString()}
            onChange={(v) => setAdulti(parseInt(v) || 1)}
            error={errors.adulti}
            rightLabel="550 lei/persoană"
          />

          {/* COPII */}
          <FormInput
            label="Număr de copii (≤14 ani)"
            type="number"
            min={0}
            value={copii.toString()}
            onChange={(v) => setCopii(parseInt(v) || 0)}
            error={errors.copii}
            rightLabel="300 lei/copil"
          />

          {/* TOTAL */}
          <div className="text-center mt-6">
            <motion.p
              key={total}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="text-2xl font-semibold text-gold mt-4"
            >
              Total: {total.toLocaleString("ro-RO")} lei
            </motion.p>
          </div>

          {/* PLATĂ */}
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
              {loading ? "Se procesează..." : "Plătește acum"}
            </button>
            <p className="text-xs text-gray-400 mt-3">
              🔒 Plata este securizată prin{" "}
              <span className="text-yellow-400 font-medium">Netopia</span>
            </p>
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
        {rightLabel && (
          <span className="text-yellow-400 text-xs">{rightLabel}</span>
        )}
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
