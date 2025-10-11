import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

/* ===========================
   1. FONT CONFIGURATION
   =========================== */
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-playfair",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
});

/* ===========================
   2. METADATA
   =========================== */
export const metadata: Metadata = {
  title: "Revelion 2026 – Grădina Ascunsă",
  description:
    "Un eveniment exclusiv de Revelion 2026 la Grădina Ascunsă: meniu gourmet, muzică live și artificii spectaculoase.",
};

/* ===========================
   3. ROOT LAYOUT
   =========================== */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} ${inter.variable} antialiased bg-black text-white min-h-screen flex flex-col`}
      >
        {/* Navbar global */}
        <Navbar />

        {/* Custom Gold Cursor */}
        <div id="cursor-dot" className="cursor-dot"></div>
        <div id="cursor-trail" className="cursor-trail"></div>

        {/* Conținut pagini */}
        <main className="flex-1">{children}</main>

        {/* Footer global */}
        <footer className="border-t border-white/10 mt-16">
          <div className="mx-auto max-w-6xl px-6 py-8 text-center text-sm text-gray-400">
            © {new Date().getFullYear()} Grădina Ascunsă · Revelion 2026 · Toate
            drepturile rezervate
          </div>
        </footer>

        {/* Script pentru mișcarea cursorului */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              const dot = document.getElementById('cursor-dot');
              const trail = document.getElementById('cursor-trail');
              let timeout;

              document.addEventListener('mousemove', (e) => {
                if (!dot || !trail) return;
                const { clientX, clientY } = e;
                dot.style.left = clientX + 'px';
                dot.style.top = clientY + 'px';
                trail.style.left = clientX + 'px';
                trail.style.top = clientY + 'px';
                dot.style.opacity = 1;
                trail.style.opacity = 0.5;

                clearTimeout(timeout);
                timeout = setTimeout(() => {
                  dot.style.opacity = 0;
                  trail.style.opacity = 0;
                }, 2000);
              });
            `,
          }}
        />
      </body>
    </html>
  );
}
