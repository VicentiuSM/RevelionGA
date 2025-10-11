import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // 🔒 extragem IP-ul doar parțial (anonimizat)
    const fullIp =
      req.headers.get("x-forwarded-for") ||
      req.headers.get("x-real-ip") ||
      "unknown";
    const ipAnon = fullIp.split(".").slice(0, 3).join(".") + ".*";

    // 🔗 URL-ul tău Google Apps Script (cu /exec)
    const googleScriptURL =
      "https://script.google.com/macros/s/AKfycbxTKuEruwRa4Bh49oJVTUUG49OwONWO0rDsZvn2ZmyUSsOnyuwUYYpwPwRCuZ6sHO_-/exec";

    // 📨 trimitem datele spre Google Script
    const res = await fetch(googleScriptURL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "visit",
        ...body,
        ip: ipAnon,
      }),
    });

    const text = await res.text();
    return NextResponse.json({ ok: true, googleResponse: text });
  } catch (err) {
    console.error("Eroare la trimiterea track:", err);
    return NextResponse.json({
      ok: false,
      error: (err as Error).message || "Eroare necunoscută",
    });
  }
}
