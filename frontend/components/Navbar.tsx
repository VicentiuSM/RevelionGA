"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-xl bg-black/80 border-b border-yellow-500/30 shadow-[0_0_15px_rgba(255,215,0,0.1)]"
          : "backdrop-blur-md bg-black/40 border-b border-white/10"
      }`}
    >
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4 text-sm uppercase tracking-wide">
        {/* Logo */}
        <Link
          href="/"
          className="text-yellow-400 font-bold text-lg md:text-xl hover:scale-105 transition-transform duration-300"
        >
          Grădina Ascunsă
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center space-x-8">
          {[
            { href: "/", label: "Acasă" },
            { href: "/menu", label: "Meniu" },
            { href: "/rezervare", label: "Rezervare" },
            { href: "/contact", label: "Contact" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative text-gray-300 hover:text-yellow-400 transition-colors duration-300 group"
            >
              {link.label}
              <span className="absolute left-0 -bottom-1 w-0 h-[1px] bg-yellow-400 group-hover:w-full transition-all duration-300"></span>
            </Link>
          ))}
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          <MobileMenu />
        </div>
      </div>
    </motion.nav>
  );
}

/* ===========================
   MOBILE MENU COMPONENT
   =========================== */
function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      {/* Hamburger Icon */}
      <button
        onClick={() => setOpen(!open)}
        className="text-yellow-400 focus:outline-none"
      >
        <motion.div
          animate={open ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
          className="w-6 h-[2px] bg-yellow-400 mb-[5px] rounded-full"
        ></motion.div>
        <motion.div
          animate={open ? { opacity: 0 } : { opacity: 1 }}
          className="w-6 h-[2px] bg-yellow-400 mb-[5px] rounded-full"
        ></motion.div>
        <motion.div
          animate={open ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
          className="w-6 h-[2px] bg-yellow-400 rounded-full"
        ></motion.div>
      </button>

      {/* Dropdown */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="absolute right-0 mt-3 w-48 bg-black/90 border border-yellow-500/30 rounded-xl shadow-lg backdrop-blur-md p-4 flex flex-col space-y-3 text-sm uppercase tracking-wide"
        >
          {[
            { href: "/", label: "Acasă" },
            { href: "/menu", label: "Meniu" },
            { href: "/rezervare", label: "Rezervare" },
            { href: "/contact", label: "Contact" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-gray-300 hover:text-yellow-400 transition"
            >
              {link.label}
            </Link>
          ))}
        </motion.div>
      )}
    </div>
  );
}
