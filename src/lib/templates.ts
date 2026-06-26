import type { EmailResult, TemplateData } from "./types";
import { wrap } from "./template-wrap";
import { EXTRA_TEMPLATE_BUILDERS } from "./templates-extra";
import { TEMPLATE_COUNT } from "./template-registry";

function tpl1(d: TemplateData): EmailResult {
  const subject = `A note for you, ${d.firstName}`;
  const body = `
    <table width="100%" cellpadding="0" cellspacing="0">
      <tr><td style="background:#2d6a4f;padding:28px 40px;">
        <p style="margin:0;font-family:Georgia,serif;font-size:22px;font-weight:bold;color:white;letter-spacing:-0.3px;">${d.businessName}</p>
        <p style="margin:4px 0 0;font-family:Arial,sans-serif;font-size:12px;color:rgba(255,255,255,0.7);text-transform:uppercase;letter-spacing:0.08em;">A personal note from our team</p>
      </td></tr>
      <tr><td style="padding:40px 40px 0;">
        <p style="font-family:Arial,sans-serif;font-size:15px;color:#374151;line-height:1.7;margin:0 0 18px;">Dear ${d.firstName},</p>
        <p style="font-family:Arial,sans-serif;font-size:15px;color:#374151;line-height:1.7;margin:0 0 18px;">
          I hope you and ${d.petFirst} are doing wonderfully together. It's been a while since ${d.doctor} completed your ESA evaluation on ${d.approval}, and I genuinely wanted to check in.
        </p>
        <p style="font-family:Arial,sans-serif;font-size:15px;color:#374151;line-height:1.7;margin:0 0 18px;">
          The bond between a person and their emotional support animal is something our team feels privileged to help make official. Moments like that are why we do this work.
        </p>
      </td></tr>
      <tr><td style="padding:24px 40px;">
        <table width="100%" cellpadding="0" cellspacing="0">
          <tr><td style="background:#f0fdf4;border-left:4px solid #2d6a4f;border-radius:0 8px 8px 0;padding:20px 24px;">
            <p style="font-family:Arial,sans-serif;font-size:14px;color:#166534;font-weight:600;margin:0 0 8px;">One small ask</p>
            <p style="font-family:Arial,sans-serif;font-size:14px;color:#374151;line-height:1.6;margin:0 0 16px;">
              If your experience with us was positive, sharing it takes just two minutes — and it helps others who are still searching for support find us.
            </p>
            <a href="${d.link}" style="display:inline-block;background:#2d6a4f;color:white;font-family:Arial,sans-serif;font-size:14px;font-weight:600;text-decoration:none;padding:11px 24px;border-radius:6px;">Share My Experience</a>
          </td></tr>
        </table>
      </td></tr>
      <tr><td style="padding:8px 40px 40px;">
        <p style="font-family:Arial,sans-serif;font-size:14px;color:#6b7280;line-height:1.7;margin:0 0 8px;">No pressure at all — I just wanted to reach out personally.</p>
        <p style="font-family:Arial,sans-serif;font-size:14px;color:#374151;line-height:1.7;margin:0;">Warmly,<br><strong style="color:#2d6a4f;">The ${d.businessName} Team</strong></p>
      </td></tr>
    </table>`;
  return wrap(subject, body, d);
}

function tpl2(d: TemplateData): EmailResult {
  const subject = `${d.petFirst}'s ESA journey — a moment worth celebrating`;
  const body = `
    <table width="100%" cellpadding="0" cellspacing="0">
      <tr><td style="padding:36px 40px 20px;text-align:center;">
        <p style="font-family:Arial,sans-serif;font-size:11px;font-weight:700;color:#9ca3af;letter-spacing:0.06em;margin:0 0 20px;">${d.businessName}</p>
        <p style="font-family:Georgia,serif;font-size:15px;color:#2d6a4f;margin:0 auto 20px;font-style:italic;">For ${d.petFirst}</p>
        <h1 style="font-family:Georgia,serif;font-size:26px;color:#1a202c;margin:0 0 10px;font-weight:bold;line-height:1.2;">You did something meaningful, ${d.firstName}</h1>
        <p style="font-family:Arial,sans-serif;font-size:14px;color:#6b7280;margin:0;">Approved on ${d.approval} by ${d.doctor}</p>
      </td></tr>
      <tr><td style="padding:0 40px 24px;">
        <hr style="border:none;border-top:1px solid #f0f0eb;margin:0 0 24px;">
        <p style="font-family:Arial,sans-serif;font-size:15px;color:#374151;line-height:1.7;margin:0 0 16px;">
          Getting an ESA letter for ${d.petFirst} wasn't just paperwork — it was a step toward taking your mental health seriously. That matters.
        </p>
        <p style="font-family:Arial,sans-serif;font-size:15px;color:#374151;line-height:1.7;margin:0 0 24px;">
          There are many people still wondering if this process is trustworthy or whether it's right for them. A quick honest review from you — even a sentence or two — can make a real difference for them.
        </p>
        <table width="100%" cellpadding="0" cellspacing="0">
          <tr>
            <td style="background:#1a202c;border-radius:8px;padding:24px;text-align:center;">
              <p style="font-family:Georgia,serif;font-size:17px;color:white;margin:0 0 16px;line-height:1.5;">"What was your experience like with us?"</p>
              <a href="${d.link}" style="display:inline-block;background:#2d6a4f;color:white;font-family:Arial,sans-serif;font-size:14px;font-weight:600;text-decoration:none;padding:12px 28px;border-radius:6px;">Write a Short Review</a>
            </td>
          </tr>
        </table>
      </td></tr>
      <tr><td style="padding:0 40px 36px;">
        <p style="font-family:Arial,sans-serif;font-size:13px;color:#9ca3af;line-height:1.6;margin:0;">Takes about 90 seconds. Your name and ${d.today} will remain private unless you choose to share them.</p>
      </td></tr>
    </table>`;
  return wrap(subject, body, d);
}

function tpl3(d: TemplateData): EmailResult {
  const subject = `Quick question about your ESA letter, ${d.firstName}`;
  const body = `
    <table width="100%" cellpadding="0" cellspacing="0">
      <tr><td style="border-bottom:3px solid #2d6a4f;padding:20px 40px;">
        <table width="100%" cellpadding="0" cellspacing="0">
          <tr>
            <td><p style="font-family:Arial,sans-serif;font-size:16px;font-weight:700;color:#2d6a4f;margin:0;">${d.businessName}</p></td>
            <td align="right"><p style="font-family:Arial,sans-serif;font-size:12px;color:#9ca3af;margin:0;">${d.today}</p></td>
          </tr>
        </table>
      </td></tr>
      <tr><td style="padding:36px 40px 0;">
        <p style="font-family:Arial,sans-serif;font-size:15px;color:#374151;line-height:1.7;margin:0 0 16px;">Hi ${d.firstName},</p>
        <p style="font-family:Arial,sans-serif;font-size:15px;color:#374151;line-height:1.7;margin:0 0 16px;">
          ${d.doctor} completed your ESA evaluation for ${d.petFirst} back on ${d.approval}. We hope the letter has been useful — for housing, travel, or simply for peace of mind.
        </p>
        <p style="font-family:Arial,sans-serif;font-size:15px;color:#374151;line-height:1.7;margin:0 0 24px;">
          I have one small favor to ask: <strong>would you be willing to leave us a short review?</strong>
        </p>
      </td></tr>
      <tr><td style="padding:0 40px 24px;">
        <table cellpadding="0" cellspacing="0" style="background:#fafaf8;border:1px solid #e5e7eb;border-radius:8px;width:100%;">
          <tr>
            <td style="padding:20px 24px;">
              <p style="font-family:Arial,sans-serif;font-size:13px;font-weight:700;color:#374151;text-transform:uppercase;letter-spacing:0.06em;margin:0 0 12px;">Why it matters</p>
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr><td style="padding:5px 0;font-family:Arial,sans-serif;font-size:14px;color:#374151;">✦ &nbsp; Helps others find trustworthy ESA providers</td></tr>
                <tr><td style="padding:5px 0;font-family:Arial,sans-serif;font-size:14px;color:#374151;">✦ &nbsp; Takes less than 2 minutes</td></tr>
                <tr><td style="padding:5px 0;font-family:Arial,sans-serif;font-size:14px;color:#374151;">✦ &nbsp; No account needed</td></tr>
              </table>
            </td>
          </tr>
          <tr><td style="padding:0 24px 20px;">
            <a href="${d.link}" style="display:block;background:#2d6a4f;color:white;font-family:Arial,sans-serif;font-size:15px;font-weight:600;text-decoration:none;padding:13px 0;border-radius:6px;text-align:center;">Leave a Review for ${d.businessName}</a>
          </td></tr>
        </table>
      </td></tr>
      <tr><td style="padding:0 40px 36px;">
        <p style="font-family:Arial,sans-serif;font-size:14px;color:#374151;line-height:1.7;margin:0 0 4px;">Thank you, ${d.firstName}. We really appreciate it.</p>
        <p style="font-family:Arial,sans-serif;font-size:14px;color:#374151;margin:0;">— The ${d.businessName} Team</p>
      </td></tr>
    </table>`;
  return wrap(subject, body, d);
}

function tpl4(d: TemplateData): EmailResult {
  const subject = `${d.firstName}, how has ${d.petFirst} been?`;
  const body = `
    <table width="100%" cellpadding="0" cellspacing="0">
      <tr><td style="background:linear-gradient(135deg,#134e2a 0%,#2d6a4f 100%);padding:40px 40px 32px;">
        <p style="font-family:Arial,sans-serif;font-size:11px;font-weight:700;color:rgba(255,255,255,0.6);text-transform:uppercase;letter-spacing:0.1em;margin:0 0 16px;">${d.businessName}</p>
        <h1 style="font-family:Georgia,serif;font-size:24px;color:white;margin:0;line-height:1.3;font-weight:normal;font-style:italic;">
          "The connection between a person and their ESA is unlike anything else."
        </h1>
      </td></tr>
      <tr><td style="padding:36px 40px 0;">
        <p style="font-family:Arial,sans-serif;font-size:15px;color:#374151;line-height:1.7;margin:0 0 16px;">Hi ${d.firstName},</p>
        <p style="font-family:Arial,sans-serif;font-size:15px;color:#374151;line-height:1.7;margin:0 0 16px;">
          On ${d.approval}, ${d.doctor} reviewed your emotional support needs and approved ${d.petFirst} as your ESA companion. That was a meaningful step — and we hope the journey since then has brought you some comfort and stability.
        </p>
        <p style="font-family:Arial,sans-serif;font-size:15px;color:#374151;line-height:1.7;margin:0 0 24px;">
          People searching for ESA support often feel uncertain about where to turn. When they come across an honest review from someone like you, it gives them the confidence to take that first step.
        </p>
      </td></tr>
      <tr><td style="padding:0 40px 36px;">
        <table cellpadding="0" cellspacing="0" style="width:100%;border-top:2px dashed #e5e7eb;border-bottom:2px dashed #e5e7eb;padding:24px 0;margin:0 0 24px;">
          <tr>
            <td style="width:48px;vertical-align:top;padding-top:3px;font-family:Georgia,serif;font-size:22px;color:#2d6a4f;">—</td>
            <td style="padding-left:12px;">
              <p style="font-family:Arial,sans-serif;font-size:15px;font-weight:600;color:#1a202c;margin:0 0 8px;">Would you share your story?</p>
              <p style="font-family:Arial,sans-serif;font-size:14px;color:#6b7280;line-height:1.6;margin:0 0 16px;">Even just 2–3 sentences about how it went. That's all it takes.</p>
              <a href="${d.link}" style="display:inline-block;background:#2d6a4f;color:white;font-family:Arial,sans-serif;font-size:14px;font-weight:600;text-decoration:none;padding:11px 22px;border-radius:6px;">Write My Review →</a>
            </td>
          </tr>
        </table>
        <p style="font-family:Arial,sans-serif;font-size:14px;color:#9ca3af;line-height:1.6;margin:0;">With gratitude,<br>${d.businessName} — ${d.today}</p>
      </td></tr>
    </table>`;
  return wrap(subject, body, d);
}

function tpl5(d: TemplateData): EmailResult {
  const subject = `A message regarding your ESA evaluation, ${d.firstName}`;
  const body = `
    <table width="100%" cellpadding="0" cellspacing="0">
      <tr><td style="padding:32px 40px 0;">
        <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:28px;">
          <tr>
            <td style="vertical-align:middle;">
              <p style="font-family:Arial,sans-serif;font-size:11px;font-weight:700;color:#2d6a4f;text-transform:uppercase;letter-spacing:0.1em;margin:0 0 2px;">${d.businessName}</p>
              <p style="font-family:Arial,sans-serif;font-size:13px;color:#9ca3af;margin:0;">Licensed Mental Health Professionals</p>
            </td>
            <td align="right" style="vertical-align:middle;">
              <p style="font-family:Arial,sans-serif;font-size:12px;color:#9ca3af;margin:0;text-align:right;">${d.today}</p>
            </td>
          </tr>
        </table>
        <hr style="border:none;border-top:1px solid #e5e7eb;margin:0 0 28px;">
        <p style="font-family:Arial,sans-serif;font-size:14px;color:#6b7280;margin:0 0 6px;">Dear ${d.firstName},</p>
        <p style="font-family:Georgia,serif;font-size:18px;color:#1a202c;line-height:1.4;font-style:italic;margin:0 0 24px;">
          "I remember evaluating ${d.petFirst}'s role in your life on ${d.approval}."
        </p>
        <p style="font-family:Arial,sans-serif;font-size:15px;color:#374151;line-height:1.7;margin:0 0 16px;">
          — ${d.doctor}, your evaluating clinician
        </p>
        <p style="font-family:Arial,sans-serif;font-size:15px;color:#374151;line-height:1.7;margin:0 0 16px;">
          ESA evaluations are more than just letters. They reflect a real clinical judgment that your mental health genuinely benefits from the companionship of ${d.petFirst}.
        </p>
        <p style="font-family:Arial,sans-serif;font-size:15px;color:#374151;line-height:1.7;margin:0 0 28px;">
          If your experience with ${d.businessName} was positive, the team has asked me to pass along a request: a brief review from patients like you goes a long way in helping others access the same support.
        </p>
      </td></tr>
      <tr><td style="padding:0 40px 36px;">
        <table cellpadding="0" cellspacing="0" style="width:100%;background:#f9fafb;border:1px solid #e5e7eb;border-radius:8px;">
          <tr><td style="padding:20px 24px;text-align:center;">
            <p style="font-family:Arial,sans-serif;font-size:14px;color:#374151;margin:0 0 16px;line-height:1.6;">Your honest words help future patients make an informed decision.</p>
            <a href="${d.link}" style="display:inline-block;background:#1a202c;color:white;font-family:Arial,sans-serif;font-size:14px;font-weight:600;text-decoration:none;padding:12px 28px;border-radius:6px;">Leave a Review</a>
          </td></tr>
        </table>
        <p style="font-family:Arial,sans-serif;font-size:12px;color:#9ca3af;margin:16px 0 0;line-height:1.5;">This is a follow-up from the ${d.businessName} patient care team, not a direct message from your clinician.</p>
      </td></tr>
    </table>`;
  return wrap(subject, body, d);
}

function tpl6(d: TemplateData): EmailResult {
  const subject = `Following up on your ESA approval`;
  const body = `
    <table width="100%" cellpadding="0" cellspacing="0">
      <tr><td style="padding:40px;">
        <p style="font-family:Arial,sans-serif;font-size:13px;color:#9ca3af;margin:0 0 28px;">${d.businessName} &nbsp;·&nbsp; ${d.today}</p>
        <p style="font-family:Arial,sans-serif;font-size:15px;color:#374151;line-height:1.8;margin:0 0 16px;">Hi ${d.firstName},</p>
        <p style="font-family:Arial,sans-serif;font-size:15px;color:#374151;line-height:1.8;margin:0 0 16px;">
          I'm reaching out because ${d.doctor} approved your ESA letter for ${d.petFirst} on ${d.approval}, and I wanted to follow up personally.
        </p>
        <p style="font-family:Arial,sans-serif;font-size:15px;color:#374151;line-height:1.8;margin:0 0 16px;">
          We rarely ask our patients for anything after their evaluation is complete, but today I have one small ask.
        </p>
        <p style="font-family:Arial,sans-serif;font-size:15px;color:#374151;line-height:1.8;margin:0 0 28px;">
          If your experience with us was smooth and the letter served its purpose — would you mind writing a brief review? It doesn't need to be long. Even a sentence or two about how the process went helps people who are on the fence decide whether to move forward with their own ESA evaluation.
        </p>
        <table cellpadding="0" cellspacing="0">
          <tr><td style="background:#2d6a4f;border-radius:6px;">
            <a href="${d.link}" style="display:inline-block;color:white;font-family:Arial,sans-serif;font-size:15px;font-weight:600;text-decoration:none;padding:12px 28px;">Yes, I'll leave a review</a>
          </td></tr>
        </table>
        <p style="font-family:Arial,sans-serif;font-size:15px;color:#374151;line-height:1.8;margin:28px 0 0;">
          Thank you for your time, ${d.firstName}. It genuinely means a lot to us.
        </p>
        <p style="font-family:Arial,sans-serif;font-size:15px;color:#374151;line-height:1.8;margin:8px 0 0;">
          — ${d.businessName} Patient Relations
        </p>
      </td></tr>
    </table>`;
  return wrap(subject, body, d);
}

function tpl7(d: TemplateData): EmailResult {
  const subject = `After your appointment with ${d.doctor}, ${d.firstName}`;
  const body = `
    <table width="100%" cellpadding="0" cellspacing="0">
      <tr><td style="background:#f0fdf4;border-bottom:2px solid #2d6a4f;padding:24px 40px;">
        <p style="font-family:Arial,sans-serif;font-size:11px;font-weight:700;color:#2d6a4f;text-transform:uppercase;letter-spacing:0.1em;margin:0 0 8px;">${d.businessName}</p>
        <h1 style="font-family:Georgia,serif;font-size:22px;color:#1a202c;margin:0;font-weight:bold;">Your ESA appointment follow-up</h1>
      </td></tr>
      <tr><td style="padding:36px 40px 0;">
        <p style="font-family:Arial,sans-serif;font-size:15px;color:#374151;line-height:1.7;margin:0 0 16px;">Hi ${d.firstName},</p>
        <p style="font-family:Arial,sans-serif;font-size:15px;color:#374151;line-height:1.7;margin:0 0 16px;">
          Thank you for completing your telehealth appointment with ${d.doctor} on ${d.approval}. We hope your conversation about ${d.petFirst}'s role as your emotional support companion was helpful and reassuring.
        </p>
        <p style="font-family:Arial,sans-serif;font-size:15px;color:#374151;line-height:1.7;margin:0 0 24px;">
          As part of our ongoing care, we'd love to hear how your appointment experience went. Your feedback helps us improve and gives future patients confidence when scheduling their own evaluation.
        </p>
      </td></tr>
      <tr><td style="padding:0 40px 24px;">
        <table width="100%" cellpadding="0" cellspacing="0" style="background:#fafaf8;border:1px solid #e5e7eb;border-radius:8px;">
          <tr><td style="padding:24px;text-align:center;">
            <p style="font-family:Arial,sans-serif;font-size:14px;color:#374151;margin:0 0 16px;">How was your appointment with ${d.doctor}?</p>
            <a href="${d.link}" style="display:inline-block;background:#2d6a4f;color:white;font-family:Arial,sans-serif;font-size:14px;font-weight:600;text-decoration:none;padding:12px 28px;border-radius:6px;">Share Your Experience</a>
          </td></tr>
        </table>
      </td></tr>
      <tr><td style="padding:0 40px 36px;">
        <p style="font-family:Arial,sans-serif;font-size:13px;color:#9ca3af;line-height:1.6;margin:0;">Sent on ${d.today} · ${d.businessName} Patient Care</p>
      </td></tr>
    </table>`;
  return wrap(subject, body, d);
}

const TEMPLATE_BUILDERS: Record<number, (d: TemplateData) => EmailResult> = {
  1: tpl1,
  2: tpl2,
  3: tpl3,
  4: tpl4,
  5: tpl5,
  6: tpl6,
  7: tpl7,
  ...EXTRA_TEMPLATE_BUILDERS,
};

export { TEMPLATE_COUNT };

export function buildTemplate(num: number, data: TemplateData): EmailResult {
  const builder = TEMPLATE_BUILDERS[num];
  if (!builder) {
    return tpl1(data);
  }
  return builder(data);
}

export function getAutoTemplateNumber(counter: number): number {
  return ((counter - 1) % TEMPLATE_COUNT) + 1;
}

export function buildTemplateData(form: {
  businessName: string;
  patientName: string;
  petName: string;
  approvalDate: string;
  todayDate: string;
  doctorName: string;
  reviewLink: string;
}): TemplateData {
  const businessName = form.businessName.trim() || "Clinic";
  const name = form.patientName.trim() || "there";
  const pet = form.petName.trim() || "your companion";
  const approval = form.approvalDate.trim() || "recently";
  const today =
    form.todayDate.trim() ||
    new Date().toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  const doctor = form.doctorName.trim() || "your doctor";
  const link = form.reviewLink.trim() || "#";

  return {
    businessName,
    name,
    firstName: name.split(" ")[0],
    pet,
    petFirst: pet.split(" ")[0],
    approval,
    today,
    doctor,
    link,
  };
}
