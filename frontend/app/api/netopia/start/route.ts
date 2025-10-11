import { NextResponse } from "next/server";
import crypto from "crypto";

export async function POST(req: Request) {
  const { name, email, phone, persons } = await req.json();
  const amount = Number(persons) * 490; // 490 lei/persoană
  const orderId = "GA" + Date.now();

  const sign = crypto
    .createHash("sha512")
    .update(orderId + amount + process.env.NETOPIA_SIGN_KEY!)
    .digest("hex");

  // link fake de test — îl schimbăm cu Netopia sandbox după ce avem credențiale
  const redirectUrl = `https://secure.mobilpay.ro/test?mid=${process.env.NETOPIA_MERCHANT_ID}&orderid=${orderId}&amount=${amount}&sign=${sign}&currency=RON&returnurl=${process.env.NEXT_PUBLIC_SITE_URL}/succes`;

  return NextResponse.json({ url: redirectUrl });
}
