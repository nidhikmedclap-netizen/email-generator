import type { EmailResult, TemplateData } from "./types";
import {
  safePreheader,
  sanitizeSubject,
  spamSafeFooter,
  spamSafeHead,
  stripHtml,
} from "./spam-safe";

export function wrap(
  subject: string,
  bodyHTML: string,
  d: TemplateData
): EmailResult {
  const { businessName } = d;
  const safeSubject = sanitizeSubject(subject);
  const preheader = safePreheader(bodyHTML);

  const html = `<!DOCTYPE html>
<html lang="en">
${spamSafeHead(safeSubject, preheader)}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f5f5f0;padding:32px 0;">
  <tr><td align="center">
    <table role="presentation" class="email-container" width="580" cellpadding="0" cellspacing="0" border="0" style="max-width:580px;width:100%;">
      <tr><td class="email-content" style="background:#ffffff;border-radius:8px;overflow:hidden;border:1px solid #e8e4dc;">
        ${bodyHTML}
      </td></tr>
      ${spamSafeFooter(businessName)}
    </table>
  </td></tr>
</table>
</body>
</html>`;

  const plainText = [
    safeSubject,
    "",
    stripHtml(bodyHTML),
    "",
    `${businessName}`,
    "You are receiving this because you completed care with us.",
    'Reply with "unsubscribe" to stop follow-up messages.',
  ].join("\n");

  return {
    subject: safeSubject,
    html,
    plainText,
  };
}
