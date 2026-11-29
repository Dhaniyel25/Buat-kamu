// Fungsi serverless Vercel: mengirim notifikasi ke Telegram.
// Token & chat id dibaca dari Environment Variables, tidak pernah terlihat pengunjung.
module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ ok: false });

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return res.status(500).json({ ok: false, error: "Environment variable belum diisi" });

  const attempts = Math.max(0, Math.min(parseInt(req.body && req.body.attempts, 10) || 0, 999));
  const nama = process.env.NAMA_DIA || "Dia";
  const waktu = new Date().toLocaleString("id-ID", { dateStyle: "full", timeStyle: "medium", timeZone: "Asia/Jakarta" });
  const text = `${nama} klik MAU! Kalian jadian!\nWaktu: ${waktu} WIB\nSebelum klik Mau, dia sempat coba pencet Enggak ${attempts} kali.`;

  try {
    const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text })
    });
    return res.status(r.ok ? 200 : 502).json({ ok: r.ok });
  } catch (e) {
    return res.status(502).json({ ok: false });
  }
};
