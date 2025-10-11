import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // 🔗 link-ul tău Google Script /exec
    const googleScriptURL =
      "https://script.google.com/macros/s/AKfycbw_-vez4QVhOUbr6mSzDjiOj8TQHf7uo_gI4LRJMtBmiR8yKEpfAlx6x8XpibxDqpi3/exec"; // înlocuiește cu al tău complet

    const response = await fetch(googleScriptURL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await response.text(); // Google trimite JSON ca text
    return NextResponse.json({ ok: true, googleResponse: data });
  } catch (err) {
    console.error("Eroare la trimiterea spre Google Sheets:", err);
    return NextResponse.json({ ok: false, error: err });
  }
}
