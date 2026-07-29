import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const { ad, telefon, urun, mesaj } = data ?? {};

    if (!ad || !telefon) {
      return NextResponse.json(
        { ok: false, error: "Ad ve telefon zorunlu." },
        { status: 400 },
      );
    }

    const text =
      `🪨 *STONOVA — Yeni Teklif Talebi*\n` +
      `👤 ${ad}\n` +
      `📞 ${telefon}\n` +
      (urun ? `📦 İlgilenilen: ${urun}\n` : "") +
      (mesaj ? `💬 ${mesaj}\n` : "");

    // Telegram bildirimi (env varsa) — yoksa sessiz geç, form yine başarılı sayılır
    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;
    if (token && chatId) {
      await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text,
          parse_mode: "Markdown",
        }),
      }).catch(() => null);
    }

    // Her durumda kayıt (ileride DB/e-posta entegrasyonu için log)
    console.log("[TEKLIF]", JSON.stringify({ ad, telefon, urun, mesaj }));

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Sunucu hatası." },
      { status: 500 },
    );
  }
}
