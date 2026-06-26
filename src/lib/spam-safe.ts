const SUBJECT_EMOJI_RE =
  /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE00}-\u{FE0F}\u{200D}]/gu;

const SPAM_SUBJECT_PATTERNS: RegExp[] = [
  /\bact now\b/gi,
  /\bclick here\b/gi,
  /\bfree\b/gi,
  /\b100%\b/gi,
  /\bguarantee\b/gi,
  /\blimited time\b/gi,
  /\boffer\b/gi,
  /\bwinner\b/gi,
  /\bcongratulations\b/gi,
  /\burgent\b/gi,
  /\bbuy now\b/gi,
  /\bspotlight\b/gi,
  /\bbulletin\b/gi,
];

export function sanitizeSubject(subject: string): string {
  let cleaned = subject.replace(SUBJECT_EMOJI_RE, "").replace(/!{2,}/g, "!").trim();

  for (const pattern of SPAM_SUBJECT_PATTERNS) {
    cleaned = cleaned.replace(pattern, "").replace(/\s{2,}/g, " ").trim();
  }

  cleaned = cleaned.replace(/\s+([,.!?])/g, "$1");
  cleaned = cleaned.replace(/^[:\-–,\s]+/, "").trim();

  if (cleaned.length > 78) {
    cleaned = `${cleaned.slice(0, 75).trim()}...`;
  }

  return cleaned || "A note about your recent visit";
}

export function safePreheader(text: string): string {
  const plain = stripHtml(text).replace(/\s+/g, " ").trim();
  return plain.slice(0, 130);
}

export function stripHtml(html: string): string {
  return html
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>/gi, "\n\n")
    .replace(/<\/tr>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function safeLink(
  href: string,
  label: string,
  options?: { bg?: string; color?: string; block?: boolean }
): string {
  const bg = options?.bg ?? "#2d6a4f";
  const color = options?.color ?? "#ffffff";
  const block = options?.block ?? false;

  const display = block ? "block" : "inline-block";
  const align = block ? "text-align:center;" : "";

  return `<a href="${href}" style="display:${display};${align}background:${bg};color:${color};font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:600;text-decoration:none;padding:12px 24px;border-radius:6px;mso-padding-alt:0;">${label}</a>`;
}

export function spamSafeHead(subject: string, preheader: string): string {
  const hiddenPreheader = safePreheader(preheader);

  return `<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="x-apple-disable-message-reformatting">
<meta name="format-detection" content="telephone=no,address=no,email=no,date=no,url=no">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>${escapeHtml(subject)}</title>
<!--[if mso]><style>table,td{font-family:Arial,Helvetica,sans-serif !important;}</style><![endif]-->
<style>
  @media only screen and (max-width: 620px) {
    .email-container { width: 100% !important; }
    .email-content { padding: 24px !important; }
  }
</style>
</head>
<body style="margin:0;padding:0;background:#f5f5f0;font-family:Arial,Helvetica,sans-serif;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%;">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;mso-hide:all;">${escapeHtml(hiddenPreheader)}&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;</div>`;
}

export function spamSafeFooter(businessName: string): string {
  return `<tr><td style="padding:20px 24px;text-align:center;font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#9ca3af;line-height:1.6;">
        ${escapeHtml(businessName)} · Licensed Mental Health Professionals · Telehealth Services<br>
        You are receiving this because you completed care with ${escapeHtml(businessName)}.<br>
        <span style="color:#9ca3af;">To stop follow-up messages, reply with &quot;unsubscribe&quot;.</span>
      </td></tr>`;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export const SPAM_SAFE_RULES = {
  maxLinks: 1,
  avoidWords: [
    "click here",
    "act now",
    "free",
    "guarantee",
    "limited time",
    "winner",
    "buy now",
  ],
} as const;
