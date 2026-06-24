import nodemailer from "nodemailer";

// Vercel serverless function: receives the contact form POST and emails the
// submission to the business inbox via Hostinger SMTP. All credentials come
// from environment variables set in the Vercel dashboard — never hard-coded.
export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ success: false, error: "Method not allowed" });
  }

  // Vercel parses JSON bodies automatically; fall back to manual parse just in case.
  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      body = {};
    }
  }
  body = body || {};

  const { name, phone, email, service, city, message, _honey } = body;

  // Honeypot — bots fill hidden fields; humans never do.
  if (_honey) return res.status(200).json({ success: true });

  if (!name || !phone) {
    return res.status(400).json({ success: false, error: "Name and phone are required." });
  }

  const {
    SMTP_HOST = "smtp.hostinger.com",
    SMTP_PORT = "465",
    SMTP_USER,
    SMTP_PASS,
    CONTACT_TO,
  } = process.env;

  if (!SMTP_USER || !SMTP_PASS) {
    console.error("Missing SMTP_USER / SMTP_PASS environment variables.");
    return res.status(500).json({ success: false, error: "Email is not configured yet." });
  }

  const port = Number(SMTP_PORT);
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465, // 465 = implicit SSL, 587 = STARTTLS
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  const rows = [
    ["Name", name],
    ["Phone", phone],
    ["Email", email || "—"],
    ["Service", service || "—"],
    ["City / Location", city || "—"],
    ["Project details", message || "—"],
  ];

  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `
    <h2 style="font-family:sans-serif;margin:0 0 16px">New enquiry from novacoat.co.in</h2>
    <table style="font-family:sans-serif;border-collapse:collapse;font-size:14px">
      ${rows
        .map(
          ([k, v]) =>
            `<tr>
               <td style="padding:6px 16px 6px 0;color:#666;vertical-align:top"><strong>${k}</strong></td>
               <td style="padding:6px 0">${String(v).replace(/\n/g, "<br>")}</td>
             </tr>`,
        )
        .join("")}
    </table>`;

  try {
    await transporter.sendMail({
      from: `"Novacoat Website" <${SMTP_USER}>`,
      to: CONTACT_TO || SMTP_USER,
      replyTo: email || undefined,
      subject: `New enquiry — ${name}`,
      text,
      html,
    });
    return res.status(200).json({ success: true });
  } catch (err) {
    console.error("Failed to send contact email:", err);
    return res.status(502).json({ success: false, error: "Could not send your message. Please call or WhatsApp us." });
  }
}
