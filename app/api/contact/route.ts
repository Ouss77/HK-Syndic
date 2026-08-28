import nodemailer from "nodemailer";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_MESSAGE_LENGTH = 5000;

type ContactPayload = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

function asString(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function sanitizeHeader(value: string) {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function parsePayload(body: unknown): ContactPayload | null {
  if (!body || typeof body !== "object") return null;
  const data = body as Record<string, unknown>;
  return {
    name: asString(data.name, 100),
    email: asString(data.email, 254),
    phone: asString(data.phone, 40),
    subject: asString(data.subject, 120),
    message: asString(data.message, MAX_MESSAGE_LENGTH),
  };
}

function validate(payload: ContactPayload) {
  if (payload.name.length < 2) return "Veuillez indiquer votre nom complet.";
  if (!EMAIL_RE.test(payload.email)) return "Veuillez indiquer une adresse email valide.";
  if (payload.phone.length < 6) return "Veuillez indiquer un numéro de téléphone valide.";
  if (payload.message.length < 10) return "Veuillez préciser votre message.";
  return null;
}

export async function POST(request: Request) {
  let payload: ContactPayload | null = null;

  try {
    payload = parsePayload(await request.json());
  } catch {
    return Response.json({ error: "Requête invalide." }, { status: 400 });
  }

  if (!payload) {
    return Response.json({ error: "Requête invalide." }, { status: 400 });
  }

  const validationError = validate(payload);
  if (validationError) {
    return Response.json({ error: validationError }, { status: 400 });
  }

  const smtpHost = process.env.SMTP_HOST;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const toEmail = process.env.CONTACT_EMAIL || "syndic1998@gmail.com";

  if (!smtpHost || !smtpUser || !smtpPass) {
    console.error("Contact form: missing SMTP environment variables.");
    return Response.json(
      { error: "L'envoi de messages n'est pas encore configuré. Merci de nous contacter par email." },
      { status: 503 }
    );
  }

  const smtpPort = Number(process.env.SMTP_PORT || "587");
  const subjectLabel = payload.subject || "Nouveau message depuis le site";
  const mailSubject = sanitizeHeader(`[HK SYNDIC] ${subjectLabel} — ${payload.name}`);

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: `"HK SYNDIC" <${smtpUser}>`,
      to: toEmail,
      replyTo: `"${sanitizeHeader(payload.name)}" <${payload.email}>`,
      subject: mailSubject,
      text: [
        `Nom : ${payload.name}`,
        `Email : ${payload.email}`,
        `Téléphone : ${payload.phone}`,
        `Objet : ${subjectLabel}`,
        "",
        payload.message,
      ].join("\n"),
      html: `
        <div style="font-family:Arial,sans-serif;line-height:1.6;color:#1e293b">
          <h2 style="margin:0 0 16px">Nouveau message depuis hksyndic.ma</h2>
          <p><strong>Nom :</strong> ${escapeHtml(payload.name)}</p>
          <p><strong>Email :</strong> ${escapeHtml(payload.email)}</p>
          <p><strong>Téléphone :</strong> ${escapeHtml(payload.phone)}</p>
          <p><strong>Objet :</strong> ${escapeHtml(subjectLabel)}</p>
          <p style="white-space:pre-wrap"><strong>Message :</strong><br>${escapeHtml(payload.message)}</p>
        </div>
      `,
    });

    return Response.json({ ok: true });
  } catch (error) {
    console.error("Contact form: failed to send email.", error);
    return Response.json(
      { error: "L'envoi a échoué. Veuillez réessayer ou nous écrire directement." },
      { status: 500 }
    );
  }
}
