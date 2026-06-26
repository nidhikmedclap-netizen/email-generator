import type { EmailResult, TemplateData } from "./types";
import { safeLink } from "./spam-safe";
import { wrap } from "./template-wrap";

type Layout =
  | "green-banner"
  | "centered-hero"
  | "dated-bar"
  | "gradient-quote"
  | "clinical"
  | "minimal"
  | "soft-band"
  | "dark-cta"
  | "left-accent"
  | "checklist"
  | "split-tone"
  | "postcard"
  | "bulletin"
  | "thread"
  | "thank-card"
  | "reflection"
  | "impact"
  | "feedback"
  | "poll"
  | "closing";

interface VariantConfig {
  id: number;
  subject: (d: TemplateData) => string;
  layout: Layout;
  headline?: (d: TemplateData) => string;
  paragraphs: ((d: TemplateData) => string)[];
  cta: string;
  signoff?: (d: TemplateData) => string;
  accent?: string;
}

const P = {
  sans: "font-family:Arial,sans-serif",
  serif: "font-family:Georgia,serif",
  body: "font-size:15px;color:#374151;line-height:1.7;margin:0 0 16px",
  muted: "font-size:13px;color:#9ca3af;line-height:1.6;margin:0",
  pad: "padding:36px 40px",
};

function btn(d: TemplateData, text: string, bg = "#2d6a4f", color = "#ffffff") {
  return safeLink(d.link, text, { bg, color });
}

function renderBody(d: TemplateData, c: VariantConfig): string {
  const accent = c.accent ?? "#2d6a4f";
  const headline = c.headline?.(d) ?? "";
  const paras = c.paragraphs.map((p) => p(d));
  const signoff = c.signoff?.(d) ?? `— ${d.businessName}`;

  switch (c.layout) {
    case "green-banner":
      return `<table width="100%" cellpadding="0" cellspacing="0">
        <tr><td style="background:${accent};padding:28px 40px;">
          <p style="margin:0;${P.serif};font-size:22px;font-weight:bold;color:white;">${d.businessName}</p>
          <p style="margin:6px 0 0;${P.sans};font-size:12px;color:rgba(255,255,255,0.75);text-transform:uppercase;letter-spacing:0.08em;">${headline}</p>
        </td></tr>
        <tr><td style="${P.pad} 0;">
          <p style="${P.body};margin:0 0 16px;">Hi ${d.firstName},</p>
          ${paras.map((t) => `<p style="${P.body}">${t}</p>`).join("")}
        </td></tr>
        <tr><td style="padding:0 40px 36px;text-align:center;">${btn(d, c.cta)}</td></tr>
        <tr><td style="padding:0 40px 36px;"><p style="${P.muted}">${signoff}</p></td></tr>
      </table>`;

    case "centered-hero":
      return `<table width="100%" cellpadding="0" cellspacing="0">
        <tr><td style="padding:36px 40px 20px;text-align:center;">
          <p style="${P.sans};font-size:11px;font-weight:700;color:#9ca3af;text-transform:uppercase;letter-spacing:0.1em;margin:0 0 16px;">${d.businessName}</p>
          <h1 style="${P.serif};font-size:24px;color:#1a202c;margin:0 0 12px;font-weight:bold;">${headline}</h1>
        </td></tr>
        <tr><td style="padding:0 40px 24px;">
          ${paras.map((t) => `<p style="${P.body}">${t}</p>`).join("")}
          <table width="100%" cellpadding="0" cellspacing="0"><tr><td style="background:#1a202c;border-radius:8px;padding:24px;text-align:center;margin-top:16px;">
            <p style="${P.serif};font-size:16px;color:white;margin:0 0 16px;">${c.cta}?</p>
            ${btn(d, c.cta)}
          </td></tr></table>
        </td></tr>
        <tr><td style="padding:0 40px 36px;"><p style="${P.muted};text-align:center;">${signoff}</p></td></tr>
      </table>`;

    case "dated-bar":
      return `<table width="100%" cellpadding="0" cellspacing="0">
        <tr><td style="border-bottom:3px solid ${accent};padding:20px 40px;">
          <table width="100%"><tr>
            <td><p style="${P.sans};font-size:16px;font-weight:700;color:${accent};margin:0;">${d.businessName}</p></td>
            <td align="right"><p style="${P.sans};font-size:12px;color:#9ca3af;margin:0;">${d.today}</p></td>
          </tr></table>
        </td></tr>
        <tr><td style="${P.pad} 0;">
          <p style="${P.body};font-weight:600;margin:0 0 8px;">${headline}</p>
          ${paras.map((t) => `<p style="${P.body}">${t}</p>`).join("")}
        </td></tr>
        <tr><td style="padding:0 40px 36px;">${btn(d, c.cta, accent)}</td></tr>
        <tr><td style="padding:0 40px 36px;"><p style="${P.muted}">${signoff}</p></td></tr>
      </table>`;

    case "gradient-quote":
      return `<table width="100%" cellpadding="0" cellspacing="0">
        <tr><td style="background:linear-gradient(135deg,#134e2a 0%,${accent} 100%);padding:36px 40px;">
          <p style="${P.sans};font-size:11px;font-weight:700;color:rgba(255,255,255,0.6);text-transform:uppercase;letter-spacing:0.1em;margin:0 0 12px;">${d.businessName}</p>
          <h1 style="${P.serif};font-size:22px;color:white;margin:0;font-style:italic;font-weight:normal;">${headline}</h1>
        </td></tr>
        <tr><td style="${P.pad} 0;">
          ${paras.map((t) => `<p style="${P.body}">${t}</p>`).join("")}
        </td></tr>
        <tr><td style="padding:0 40px 36px;">${btn(d, c.cta)}</td></tr>
        <tr><td style="padding:0 40px 36px;"><p style="${P.muted}">${signoff} · ${d.today}</p></td></tr>
      </table>`;

    case "clinical":
      return `<table width="100%" cellpadding="0" cellspacing="0">
        <tr><td style="padding:32px 40px 0;">
          <p style="${P.sans};font-size:11px;font-weight:700;color:${accent};text-transform:uppercase;letter-spacing:0.1em;margin:0 0 4px;">${d.businessName}</p>
          <p style="${P.sans};font-size:13px;color:#9ca3af;margin:0 0 24px;">${d.today}</p>
          <hr style="border:none;border-top:1px solid #e5e7eb;margin:0 0 24px;">
          <p style="${P.serif};font-size:18px;color:#1a202c;font-style:italic;margin:0 0 20px;">${headline}</p>
          ${paras.map((t) => `<p style="${P.body}">${t}</p>`).join("")}
        </td></tr>
        <tr><td style="padding:0 40px 36px;">
          <table width="100%" style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:8px;"><tr><td style="padding:20px 24px;text-align:center;">
            ${btn(d, c.cta, "#1a202c")}
          </td></tr></table>
          <p style="${P.muted};margin-top:16px;">${signoff}</p>
        </td></tr>
      </table>`;

    case "minimal":
      return `<table width="100%" cellpadding="0" cellspacing="0">
        <tr><td style="padding:40px;">
          <p style="${P.sans};font-size:13px;color:#9ca3af;margin:0 0 24px;">${d.businessName} · ${d.today}</p>
          <p style="${P.body};margin:0 0 16px;">Hi ${d.firstName},</p>
          ${paras.map((t) => `<p style="${P.body};line-height:1.8;">${t}</p>`).join("")}
          <p style="margin:24px 0;">${btn(d, c.cta)}</p>
          <p style="${P.body};margin:0;">${signoff}</p>
        </td></tr>
      </table>`;

    case "soft-band":
      return `<table width="100%" cellpadding="0" cellspacing="0">
        <tr><td style="background:#f0fdf4;border-bottom:2px solid ${accent};padding:24px 40px;">
          <p style="${P.sans};font-size:11px;font-weight:700;color:${accent};text-transform:uppercase;letter-spacing:0.1em;margin:0 0 8px;">${d.businessName}</p>
          <h1 style="${P.serif};font-size:22px;color:#1a202c;margin:0;font-weight:bold;">${headline}</h1>
        </td></tr>
        <tr><td style="${P.pad} 0;">
          ${paras.map((t) => `<p style="${P.body}">${t}</p>`).join("")}
        </td></tr>
        <tr><td style="padding:0 40px 24px;">
          <table width="100%" style="background:#fafaf8;border:1px solid #e5e7eb;border-radius:8px;"><tr><td style="padding:24px;text-align:center;">
            ${btn(d, c.cta)}
          </td></tr></table>
        </td></tr>
        <tr><td style="padding:0 40px 36px;"><p style="${P.muted}">${signoff}</p></td></tr>
      </table>`;

    case "dark-cta":
      return `<table width="100%" cellpadding="0" cellspacing="0">
        <tr><td style="${P.pad} 0;">
          <p style="${P.body};margin:0 0 8px;">Dear ${d.firstName},</p>
          <p style="${P.serif};font-size:20px;color:#1a202c;margin:0 0 20px;font-weight:bold;">${headline}</p>
          ${paras.map((t) => `<p style="${P.body}">${t}</p>`).join("")}
        </td></tr>
        <tr><td style="padding:0 40px 24px;">
          <table width="100%"><tr><td style="background:#1a202c;border-radius:8px;padding:28px;text-align:center;">
            <p style="${P.sans};font-size:14px;color:#d1d5db;margin:0 0 16px;">${headline}</p>
            ${btn(d, c.cta, accent)}
          </td></tr></table>
        </td></tr>
        <tr><td style="padding:0 40px 36px;"><p style="${P.muted}">${signoff}</p></td></tr>
      </table>`;

    case "left-accent":
      return `<table width="100%" cellpadding="0" cellspacing="0">
        <tr><td style="${P.pad} 0;">
          ${paras.map((t, i) => `<table width="100%" style="margin-bottom:${i < paras.length - 1 ? "16" : "0"}px;"><tr>
            <td style="width:4px;background:${accent};border-radius:2px;"></td>
            <td style="padding-left:20px;"><p style="${P.body};margin:0;">${t}</p></td>
          </tr></table>`).join("")}
        </td></tr>
        <tr><td style="padding:16px 40px 36px;">${btn(d, c.cta)}<p style="${P.muted};margin-top:20px;">${signoff}</p></td></tr>
      </table>`;

    case "checklist":
      return `<table width="100%" cellpadding="0" cellspacing="0">
        <tr><td style="${P.pad} 0;">
          <p style="${P.body};font-weight:600;margin:0 0 16px;">${headline}</p>
          ${paras.map((t) => `<p style="${P.body}">${t}</p>`).join("")}
          <table width="100%" style="background:#fafaf8;border:1px solid #e5e7eb;border-radius:8px;margin:20px 0;">
            <tr><td style="padding:20px 24px;">
              <p style="${P.sans};font-size:13px;font-weight:700;color:#374151;text-transform:uppercase;letter-spacing:0.06em;margin:0 0 12px;">Quick facts</p>
              <p style="${P.sans};font-size:14px;color:#374151;margin:6px 0;">✓ Approved ${d.approval} by ${d.doctor}</p>
              <p style="${P.sans};font-size:14px;color:#374151;margin:6px 0;">✓ Companion: ${d.petFirst}</p>
              <p style="${P.sans};font-size:14px;color:#374151;margin:6px 0;">✓ Takes under 2 minutes</p>
            </td></tr>
            <tr><td style="padding:0 24px 20px;">${btn(d, c.cta, accent)}</td></tr>
          </table>
        </td></tr>
        <tr><td style="padding:0 40px 36px;"><p style="${P.muted}">${signoff}</p></td></tr>
      </table>`;

    case "split-tone":
      return `<table width="100%" cellpadding="0" cellspacing="0">
        <tr><td style="background:${accent};padding:20px 40px;">
          <p style="${P.sans};font-size:18px;font-weight:700;color:white;margin:0;">${headline}</p>
        </td></tr>
        <tr><td style="background:#fafaf8;padding:32px 40px;">
          ${paras.map((t) => `<p style="${P.body}">${t}</p>`).join("")}
          ${btn(d, c.cta)}
        </td></tr>
        <tr><td style="padding:20px 40px 36px;"><p style="${P.muted}">${signoff}</p></td></tr>
      </table>`;

    case "postcard":
      return `<table width="100%" cellpadding="0" cellspacing="0">
        <tr><td style="padding:32px 40px 0;">
          <table width="100%" style="border:2px dashed #d1d5db;border-radius:8px;"><tr><td style="padding:28px;">
            <p style="${P.sans};font-size:12px;color:#9ca3af;margin:0 0 16px;">${d.businessName} · Postcard note</p>
            <p style="${P.body};margin:0 0 12px;">Dear ${d.firstName},</p>
            ${paras.map((t) => `<p style="${P.body}">${t}</p>`).join("")}
            <p style="margin:20px 0 0;">${btn(d, c.cta)}</p>
          </td></tr></table>
        </td></tr>
        <tr><td style="padding:16px 40px 36px;"><p style="${P.muted}">${signoff}</p></td></tr>
      </table>`;

    case "bulletin":
      return `<table width="100%" cellpadding="0" cellspacing="0">
        <tr><td style="background:#1a202c;padding:16px 40px;text-align:center;">
          <p style="${P.sans};font-size:12px;font-weight:600;color:white;letter-spacing:0.04em;margin:0;">${d.businessName} — patient update</p>
        </td></tr>
        <tr><td style="${P.pad} 0;">
          <h2 style="${P.serif};font-size:20px;color:#1a202c;margin:0 0 16px;">${headline}</h2>
          ${paras.map((t) => `<p style="${P.body}">${t}</p>`).join("")}
        </td></tr>
        <tr><td style="padding:0 40px 36px;text-align:center;">${btn(d, c.cta, accent)}</td></tr>
        <tr><td style="padding:0 40px 36px;"><p style="${P.muted};text-align:center;">${signoff}</p></td></tr>
      </table>`;

    case "thread":
      return `<table width="100%" cellpadding="0" cellspacing="0">
        <tr><td style="${P.pad} 0;">
          <p style="${P.sans};font-size:13px;color:#9ca3af;margin:0 0 20px;">Thread · Patient follow-up · ${d.today}</p>
          <table width="100%" style="margin-bottom:16px;"><tr>
            <td style="width:36px;vertical-align:top;"><div style="width:32px;height:32px;background:${accent};border-radius:50%;color:white;text-align:center;line-height:32px;font-size:14px;">${d.businessName.charAt(0)}</div></td>
            <td style="padding-left:12px;background:#f9fafb;border-radius:8px;padding:16px;">
              <p style="${P.body};margin:0;">Hi ${d.firstName} — ${paras[0] ?? ""}</p>
            </td>
          </tr></table>
          ${paras.slice(1).map((t) => `<p style="${P.body}">${t}</p>`).join("")}
        </td></tr>
        <tr><td style="padding:0 40px 36px;">${btn(d, c.cta)}<p style="${P.muted};margin-top:20px;">${signoff}</p></td></tr>
      </table>`;

    case "thank-card":
      return `<table width="100%" cellpadding="0" cellspacing="0">
        <tr><td style="padding:40px;text-align:center;">
          <p style="${P.sans};font-size:12px;font-weight:600;color:${accent};letter-spacing:0.06em;margin:0 0 16px;text-transform:none;">A personal note</p>
          <h1 style="${P.serif};font-size:24px;color:#1a202c;margin:0 0 20px;">${headline}</h1>
          ${paras.map((t) => `<p style="${P.body}">${t}</p>`).join("")}
          ${btn(d, c.cta)}
          <p style="${P.muted};margin-top:24px;">${signoff}</p>
        </td></tr>
      </table>`;

    case "reflection":
      return `<table width="100%" cellpadding="0" cellspacing="0">
        <tr><td style="${P.pad} 0;">
          <p style="${P.serif};font-size:19px;color:#1a202c;font-style:italic;margin:0 0 24px;border-left:3px solid ${accent};padding-left:20px;">${headline}</p>
          ${paras.map((t) => `<p style="${P.body}">${t}</p>`).join("")}
          <table width="100%" style="border-top:2px dashed #e5e7eb;border-bottom:2px dashed #e5e7eb;padding:20px 0;margin:20px 0;">
            <tr><td style="text-align:center;">${btn(d, c.cta)}</td></tr>
          </table>
        </td></tr>
        <tr><td style="padding:0 40px 36px;"><p style="${P.muted}">${signoff}</p></td></tr>
      </table>`;

    case "impact":
      return `<table width="100%" cellpadding="0" cellspacing="0">
        <tr><td style="background:#f0fdf4;padding:28px 40px;text-align:center;">
          <p style="${P.sans};font-size:14px;font-weight:700;color:${accent};margin:0 0 8px;">Your words reach further than you think</p>
          <h1 style="${P.serif};font-size:22px;color:#1a202c;margin:0;">${headline}</h1>
        </td></tr>
        <tr><td style="${P.pad} 0;">
          ${paras.map((t) => `<p style="${P.body}">${t}</p>`).join("")}
        </td></tr>
        <tr><td style="padding:0 40px 36px;text-align:center;">${btn(d, c.cta)}</td></tr>
        <tr><td style="padding:0 40px 36px;"><p style="${P.muted};text-align:center;">${signoff}</p></td></tr>
      </table>`;

    case "feedback":
      return `<table width="100%" cellpadding="0" cellspacing="0">
        <tr><td style="${P.pad} 0;">
          <p style="${P.body};margin:0 0 8px;">Hi ${d.firstName},</p>
          <p style="${P.sans};font-size:13px;font-weight:700;color:${accent};text-transform:uppercase;letter-spacing:0.06em;margin:0 0 16px;">We value honest feedback</p>
          <p style="${P.serif};font-size:18px;color:#1a202c;margin:0 0 20px;">${headline}</p>
          ${paras.map((t) => `<p style="${P.body}">${t}</p>`).join("")}
        </td></tr>
        <tr><td style="padding:0 40px 36px;">
          <table width="100%" style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:8px;"><tr><td style="padding:20px 24px;text-align:center;">
            ${btn(d, c.cta, "#374151")}
          </td></tr></table>
          <p style="${P.muted};margin-top:16px;">${signoff}</p>
        </td></tr>
      </table>`;

    case "poll":
      return `<table width="100%" cellpadding="0" cellspacing="0">
        <tr><td style="${P.pad} 0;">
          <p style="${P.body};font-weight:600;margin:0 0 16px;">${headline}</p>
          ${paras.map((t) => `<p style="${P.body}">${t}</p>`).join("")}
          <p style="${P.body};margin:20px 0 0;">If you are open to it, you can leave a short review using the link below. There is no pressure either way.</p>
          <p style="margin:20px 0 0;">${btn(d, c.cta)}</p>
        </td></tr>
        <tr><td style="padding:0 40px 36px;"><p style="${P.muted}">${signoff}</p></td></tr>
      </table>`;

    case "closing":
      return `<table width="100%" cellpadding="0" cellspacing="0">
        <tr><td style="padding:40px 40px 20px;">
          ${paras.map((t) => `<p style="${P.body};line-height:1.8;">${t}</p>`).join("")}
        </td></tr>
        <tr><td style="padding:0 40px 24px;">
          <hr style="border:none;border-top:1px solid #e5e7eb;margin:0 0 24px;">
          <p style="${P.serif};font-size:17px;color:#1a202c;margin:0 0 16px;">${headline}</p>
          ${btn(d, c.cta, accent)}
        </td></tr>
        <tr><td style="padding:24px 40px 36px;">
          <p style="${P.body};margin:0;">Warm regards,</p>
          <p style="${P.sans};font-size:14px;color:${accent};font-weight:600;margin:4px 0 0;">${signoff}</p>
        </td></tr>
      </table>`;

    default:
      return `<table width="100%"><tr><td style="padding:40px;"><p style="${P.body}">${paras.join(" ")}</p>${btn(d, c.cta)}</td></tr></table>`;
  }
}

function buildVariant(c: VariantConfig) {
  return (d: TemplateData): EmailResult => {
    const subject = c.subject(d);
    const body = renderBody(d, c);
    return wrap(subject, body, d);
  };
}

const VARIANT_CONFIGS: VariantConfig[] = [
  { id: 8, subject: (d) => `Thank you, ${d.firstName}`, layout: "thank-card", headline: (d) => `We're grateful you chose ${d.businessName}`, paragraphs: [(d) => `Since ${d.approval}, when ${d.doctor} approved ${d.petFirst}'s ESA letter, you took an important step for your wellbeing.`, (d) => `If you have a moment, a short review would mean a great deal to our team and to others still searching for support.`], cta: "Share a Quick Thank You", signoff: (d) => `With appreciation, ${d.businessName}` },
  { id: 9, subject: (d) => `Just checking in, ${d.firstName}`, layout: "minimal", paragraphs: [(d) => `It's been a little while since your ESA evaluation on ${d.approval}. We hope ${d.petFirst} has been a steady source of comfort for you.`, (d) => `We're not writing to ask for much — only whether you'd be open to sharing how things went with ${d.businessName}.`], cta: "Leave a Brief Review", signoff: (d) => `${d.businessName} Care Team` },
  { id: 10, subject: (d) => `Patients like you, ${d.firstName}`, layout: "centered-hero", headline: (d) => `Your experience matters`, paragraphs: [(d) => `Patients who complete their evaluation with ${d.doctor} often tell us the process felt straightforward and respectful.`, (d) => `Would you help us highlight real patient experiences by leaving a short review?`], cta: "Add My Review", signoff: (d) => `${d.businessName}` },
  { id: 11, subject: (d) => `${d.petFirst} and you — a special bond`, layout: "gradient-quote", headline: (d) => `"The bond with ${d.petFirst} is worth protecting."`, paragraphs: [(d) => `On ${d.approval}, that bond became official through your ESA letter.`, (d) => `Others considering the same step would benefit from hearing how your experience unfolded.`], cta: "Tell Your Story", accent: "#1b4332" },
  { id: 12, subject: (d) => `Hope your letter has brought peace of mind`, layout: "soft-band", headline: (d) => `Housing & travel support`, paragraphs: [(d) => `Hi ${d.firstName}, we hope the letter ${d.doctor} provided on ${d.approval} has helped where you needed it most.`, (d) => `A honest review from you helps future patients feel confident choosing ${d.businessName}.`], cta: "Share My Experience" },
  { id: 13, subject: (d) => `Thanks for choosing telehealth, ${d.firstName}`, layout: "green-banner", headline: (d) => `Telehealth follow-up`, paragraphs: [(d) => `Your virtual appointment with ${d.doctor} on ${d.approval} is complete — thank you for trusting us with this process.`, (d) => `We'd appreciate hearing how the telehealth experience worked for you.`], cta: "Review Our Telehealth Care", accent: "#276749" },
  { id: 14, subject: (d) => `Your honest opinion, ${d.firstName}`, layout: "feedback", headline: (d) => `Good or bad — we want to hear it`, paragraphs: [(d) => `We know not every experience is perfect. If yours with ${d.petFirst}'s evaluation went well, telling others helps.`, (d) => `Even two sentences about ${d.approval} and your overall process makes a difference.`], cta: "Give Honest Feedback" },
  { id: 15, subject: (d) => `Could you spare two minutes, ${d.firstName}?`, layout: "poll", headline: (d) => `A two-minute favor`, paragraphs: [(d) => `${d.doctor} completed your evaluation for ${d.petFirst} on ${d.approval}.`, (d) => `Would you share a quick review to help someone else decide?`], cta: "Yes, I'll Review" },
  { id: 16, subject: (d) => `Your approval date: ${d.approval}`, layout: "dated-bar", headline: (d) => `Looking back on ${d.approval}`, paragraphs: [(d) => `That was the day ${d.doctor} signed off on ${d.petFirst}'s role as your emotional support companion.`, (d) => `If the process worked well for you, a short review helps others find trustworthy care.`], cta: "Write a Short Review" },
  { id: 17, subject: (d) => `Help the next patient, ${d.firstName}`, layout: "impact", headline: (d) => `Guide someone still deciding`, paragraphs: [(d) => `Before you, many patients wondered if an ESA evaluation was the right move.`, (d) => `Your perspective after working with ${d.doctor} could be exactly what someone needs to read today.`], cta: "Help a Future Patient" },
  { id: 18, subject: (d) => `A quiet reminder, ${d.firstName}`, layout: "minimal", paragraphs: [(d) => `No rush — we just wanted to follow up after your ${d.approval} approval.`, (d) => `Whenever you have a moment, a review for ${d.businessName} would be genuinely helpful.`], cta: "Leave a Review When Ready", signoff: (d) => `Patient Relations, ${d.businessName}` },
  { id: 19, subject: (d) => `Building trust, one review at a time`, layout: "bulletin", headline: (d) => `Trust matters in mental health care`, paragraphs: [(d) => `Hi ${d.firstName}, ${d.petFirst}'s approval on ${d.approval} was a meaningful milestone.`, (d) => `Reviews from real patients are how others learn to trust providers like ${d.businessName}.`], cta: "Add Your Voice" },
  { id: 20, subject: (d) => `A note from our care team`, layout: "thread", paragraphs: [(d) => `we wanted to reach out after ${d.doctor}'s evaluation on ${d.approval}.`, (d) => `Our care team is always looking to improve. If your experience was positive, would you share a brief review?`, (d) => `It helps us and helps patients who are still researching their options.`], cta: "Share Feedback", signoff: (d) => `${d.businessName} Care Team` },
  { id: 21, subject: (d) => `${d.firstName}, take a moment to reflect`, layout: "reflection", headline: (d) => `Reflect on your journey with ${d.petFirst}`, paragraphs: [(d) => `Since ${d.approval}, you've had time to see how your ESA letter fits into daily life.`, (d) => `Sharing that reflection as a review could comfort someone at the start of their own path.`], cta: "Share My Reflection" },
  { id: 22, subject: (d) => `Be a helper in our community`, layout: "impact", headline: (d) => `Community members like you`, paragraphs: [(d) => `Patients who leave reviews help build a community of support around ESA care.`, (d) => `Would you add your experience with ${d.doctor} and ${d.petFirst} to that community?`], cta: "Join In With a Review", accent: "#2f855a" },
  { id: 23, subject: (d) => `Soft follow-up for ${d.firstName}`, layout: "soft-band", headline: (d) => `Following up gently`, paragraphs: [(d) => `We hope things have been going well since ${d.approval}.`, (d) => `If you felt supported throughout your evaluation, a kind review would mean a lot — but only if you're comfortable.`], cta: "Share If You're Comfortable" },
  { id: 24, subject: (d) => `Recap: your ESA approval`, layout: "checklist", headline: (d) => `Your approval at a glance`, paragraphs: [(d) => `Hi ${d.firstName}, here's a quick recap of your evaluation journey.`], cta: "Review Your Experience" },
  { id: 25, subject: (d) => `How is ${d.petFirst} doing?`, layout: "centered-hero", headline: (d) => `Checking in on ${d.petFirst}`, paragraphs: [(d) => `We think about our patients and their companions often.`, (d) => `If ${d.doctor}'s evaluation on ${d.approval} was a positive experience, would you tell others in a short review?`], cta: "Share How It Went" },
  { id: 26, subject: (d) => `Your voice carries weight, ${d.firstName}`, layout: "clinical", headline: (d) => `"Experience speaks louder than advertising."`, paragraphs: [(d) => `You went through the evaluation process with ${d.doctor} on ${d.approval}.`, (d) => `That lived experience is more valuable to future patients than anything we could write ourselves.`], cta: "Let Your Voice Be Heard", signoff: (d) => `${d.businessName} Patient Services` },
  { id: 27, subject: (d) => `One simple ask, ${d.firstName}`, layout: "minimal", paragraphs: [(d) => `Your ESA letter for ${d.petFirst} was approved on ${d.approval}.`, (d) => `One simple ask: would you leave us a short review? That's it.`], cta: "Sure, I'll Review" },
  { id: 28, subject: (d) => `Closing the loop, ${d.firstName}`, layout: "closing", headline: (d) => `One last thing before we sign off`, paragraphs: [(d) => `We've been glad to support you and ${d.petFirst} since ${d.approval}.`, (d) => `Before we close the loop on your file, we'd love a quick review if your experience was a good one.`], cta: "Close the Loop With a Review" },
  { id: 29, subject: (d) => `You could help someone today, ${d.firstName}`, layout: "left-accent", paragraphs: [(d) => `Right now, someone is debating whether to schedule an ESA evaluation.`, (d) => `Reading about your experience with ${d.doctor} on ${d.approval} might be what helps them move forward.`], cta: "Help Someone Decide", accent: "#22543d" },
  { id: 30, subject: (d) => `Snapshot of your ESA journey`, layout: "split-tone", headline: (d) => `Your journey with ${d.petFirst}`, paragraphs: [(d) => `Approved: ${d.approval} · Clinician: ${d.doctor}`, (d) => `If this snapshot reflects a good experience, we'd love you to share it as a review.`], cta: "Share My Snapshot", accent: "#2d6a4f" },
  { id: 31, subject: (d) => `Candid thoughts welcome, ${d.firstName}`, layout: "feedback", headline: (d) => `We mean it — be candid`, paragraphs: [(d) => `We're not looking for perfection. We're looking for honesty about your time with ${d.businessName}.`, (d) => `If the process with ${d.petFirst} worked for you, saying so plainly helps others.`], cta: "Share Candidly" },
  { id: 32, subject: (d) => `You're part of our support circle`, layout: "thank-card", headline: (d) => `Welcome to the circle`, paragraphs: [(d) => `Every patient who completes an evaluation becomes part of a wider support circle.`, (d) => `Reviews keep that circle strong for people still looking for help.`], cta: "Strengthen the Circle", signoff: (d) => `${d.businessName} Community` },
  { id: 33, subject: (d) => `${d.petFirst}'s letter — did it help?`, layout: "dark-cta", headline: (d) => `Did the letter serve its purpose?`, paragraphs: [(d) => `Hi ${d.firstName}, ${d.doctor} approved ${d.petFirst}'s ESA letter on ${d.approval}.`, (d) => `If it helped with housing, travel, or daily peace of mind, others deserve to know ${d.businessName} can deliver that.`], cta: "Confirm It Helped" },
  { id: 34, subject: (d) => `A friendly nudge, ${d.firstName}`, layout: "postcard", paragraphs: [(d) => `Consider this a friendly nudge — not pressure.`, (d) => `If your evaluation went smoothly on ${d.approval}, a quick review would brighten our day and help a future patient.`], cta: "Nudge Back With a Review" },
  { id: 35, subject: (d) => `Reflecting on your care`, layout: "reflection", headline: (d) => `"Care that feels personal makes all the difference."`, paragraphs: [(d) => `We hope your time with ${d.doctor} felt personal and respectful.`, (d) => `Reflecting on that in a short review helps us keep that standard for everyone.`], cta: "Reflect in a Review" },
  { id: 36, subject: (d) => `Our door is open, ${d.firstName}`, layout: "green-banner", headline: (d) => `An open invitation`, paragraphs: [(d) => `Our door remains open for any follow-up care you need.`, (d) => `If you also have a moment to review your ${d.approval} evaluation experience, we'd be grateful.`], cta: "Accept the Invitation", accent: "#38a169" },
  { id: 37, subject: (d) => `Let's be real, ${d.firstName}`, layout: "split-tone", headline: (d) => `Real talk about reviews`, paragraphs: [(d) => `We know review requests can feel awkward. We're asking because patient voices genuinely shape who finds us.`, (d) => `If ${d.doctor} and ${d.petFirst}'s process worked for you, saying so helps.`], cta: "Keep It Real — Review", accent: "#1a365d" },
  { id: 38, subject: (d) => `${d.petFirst}'s story deserves telling`, layout: "gradient-quote", headline: (d) => `"Every companion has a story."`, paragraphs: [(d) => `${d.petFirst}'s story with you started long before ${d.approval}.`, (d) => `Telling how ${d.businessName} fit into that story could guide someone else.`], cta: "Tell the Story" },
  { id: 39, subject: (d) => `Your evaluation recap, ${d.firstName}`, layout: "checklist", headline: (d) => `Evaluation summary`, paragraphs: [(d) => `Here's what we have on file from your evaluation experience.`], cta: "Review the Experience", accent: "#2c5282" },
  { id: 40, subject: (d) => `Help others make an informed choice`, layout: "impact", headline: (d) => `Informed decisions start with real reviews`, paragraphs: [(d) => `You researched before choosing ${d.businessName}.`, (d) => `Someone else is doing that same research right now. Your review after ${d.approval} could be their deciding factor.`], cta: "Help Them Decide" },
  { id: 41, subject: (d) => `A personal note for ${d.firstName}`, layout: "postcard", paragraphs: [(d) => `This isn't a mass email — it's a personal note after your time with ${d.doctor}.`, (d) => `If ${d.petFirst}'s approval process felt human and caring, we'd love you to say so in a review.`], cta: "Add a Personal Review" },
  { id: 42, subject: (d) => `Whenever you're ready, ${d.firstName}`, layout: "minimal", paragraphs: [(d) => `No deadline, no pressure — whenever you're ready.`, (d) => `If your ${d.approval} evaluation with ${d.doctor} was a good experience, a review for ${d.businessName} would help others.`], cta: "Review When Ready" },
  { id: 43, subject: (d) => `Share your experience with us`, layout: "dated-bar", headline: (d) => `Experience sharing request`, paragraphs: [(d) => `We learn the most from patients like you who've been through the full process with ${d.petFirst}.`, (d) => `Sharing your experience takes less time than you might think.`], cta: "Share Experience", accent: "#285e61" },
  { id: 44, subject: (d) => `A thoughtful note for you`, layout: "soft-band", headline: (d) => `Thinking of you and ${d.petFirst}`, paragraphs: [(d) => `We hope this note finds you and ${d.petFirst} well.`, (d) => `Thoughtful reviews from patients after ${d.approval} help us continue providing thoughtful care.`], cta: "Leave a Thoughtful Review" },
  { id: 45, subject: (d) => `Your letter milestone on ${d.approval}`, layout: "centered-hero", headline: (d) => `A milestone worth noting`, paragraphs: [(d) => `On ${d.approval}, you reached an important milestone with ${d.petFirst}'s ESA letter.`, (d) => `Sharing how that process went can help someone else feel confident taking the same step.`], cta: "Share How It Went" },
  { id: 46, subject: (d) => `The patient voice matters`, layout: "bulletin", headline: (d) => `Patient Voice Project`, paragraphs: [(d) => `Hi ${d.firstName}, we're collecting patient voices to share authentic experiences.`, (d) => `Yours after working with ${d.doctor} on ${d.approval} would be a welcome addition.`], cta: "Add My Voice" },
  { id: 47, subject: (d) => `A gentle request, ${d.firstName}`, layout: "poll", headline: (d) => `Gentle request`, paragraphs: [(d) => `We try not to ask patients for much. Today we have one gentle request.`, (d) => `Would you review your experience with ${d.petFirst}'s evaluation?`], cta: "Gentle Yes — Review" },
  { id: 48, subject: (d) => `Continuing your care journey`, layout: "clinical", headline: (d) => `"Care doesn't end when the letter arrives."`, paragraphs: [(d) => `Your care journey with ${d.businessName} continued after ${d.approval}.`, (d) => `Part of that journey is sharing whether the process worked for you and ${d.petFirst}.`], cta: "Continue With a Review" },
  { id: 49, subject: (d) => `Honest words from ${d.firstName}?`, layout: "left-accent", paragraphs: [(d) => `Honest words from patients are the backbone of trust in mental health services.`, (d) => `If your evaluation with ${d.doctor} was straightforward and supportive, please share that honestly.`], cta: "Share Honest Words", accent: "#744210" },
  { id: 50, subject: (d) => `One final thank you, ${d.firstName}`, layout: "thank-card", headline: (d) => `Thank you — truly`, paragraphs: [(d) => `This is our last follow-up about your ${d.approval} evaluation for ${d.petFirst}.`, (d) => `Thank you for trusting ${d.businessName}. If you are willing, a short review would help the next patient.`], cta: "Leave a Short Review", signoff: (d) => `With sincere thanks, ${d.businessName}` },
];

export const EXTRA_TEMPLATE_BUILDERS: Record<number, (d: TemplateData) => EmailResult> =
  Object.fromEntries(
    VARIANT_CONFIGS.map((c) => [c.id, buildVariant(c)])
  );
