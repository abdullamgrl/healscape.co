/*
 * HTML for the patient confirmation email ("Option B: Bold banner", approved Dec 2026).
 * Email apps ignore most CSS, so this uses tables and inline styles only. Pure function with
 * no imports, so it can be previewed outside Next.js.
 */

export type ConfirmationEmailData = {
  /** Already checked by safeFirstName(); undefined means "Hello". */
  firstName?: string;
  reference: string;
  topic: string;
  speciality?: string;
  reviewTime: string;
  siteUrl: string;
  siteEmail: string;
  phoneDisplay: string;
  whatsappNumber: string;
  location: string;
};

const c = {
  forest: "#0d3b34",
  ink: "#0b332d",
  ink2: "#435752",
  muted: "#5c6b67",
  emerald: "#1f8a64",
  emeraldText: "#187052",
  mint: "#74d3a8",
  amber: "#f2b441",
  strip: "#eef5f1",
  sand: "#f3efe8",
  line: "#dce6e1",
  mist: "#cfe3da",
  page: "#fafbf9",
};

const esc = (v: string) =>
  v.replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]!);

export function confirmationEmailHtml(d: ConfirmationEmailData) {
  const host = d.siteUrl.replace(/^https?:\/\//, "");
  const reportsLink = `mailto:${d.siteEmail}?subject=${encodeURIComponent(`Medical reports for ${d.reference}`)}`;
  const greeting = d.firstName ? `Thank you, ${esc(d.firstName)}.` : "Thank you.";
  const step = (state: "done" | "next" | "later", label: string, title: string, sub: string) => {
    const circle =
      state === "done"
        ? `background:${c.emerald};color:#ffffff;`
        : state === "next"
          ? `background:${c.strip};border:2px solid ${c.emerald};color:${c.emerald};`
          : `background:${c.strip};border:2px solid ${c.mist};color:${c.muted};`;
    const size = state === "done" ? 38 : 34;
    return `<td width="33%" valign="top" style="padding:0 4px;text-align:center;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.45;color:${c.ink2};">
        <div style="width:${size}px;height:${size}px;line-height:${size}px;margin:0 auto 8px;border-radius:50%;${circle}font-weight:bold;font-size:15px;">${label}</div>
        <b style="color:${c.ink};">${title}</b><br>${sub}
      </td>`;
  };

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<title>We've received your enquiry</title>
</head>
<body style="margin:0;padding:0;background:${c.page};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">A coordinator will reply within ${esc(d.reviewTime)}. Your reference is ${esc(d.reference)}.</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${c.page};padding:28px 12px;font-family:Arial,Helvetica,sans-serif;">
  <tr><td align="center">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid ${c.line};">

      <tr><td style="background:${c.forest};padding:28px 32px 30px;">
        <table role="presentation" cellpadding="0" cellspacing="0"><tr>
          <td valign="middle" style="padding-right:10px;"><img src="${d.siteUrl}/images/email/healscape-mark.png" width="34" height="34" alt="" style="display:block;border:0;width:34px;height:34px;"></td>
          <td valign="middle" style="font-family:Arial,Helvetica,sans-serif;font-size:24px;font-weight:bold;letter-spacing:-0.02em;color:#ffffff;">Heal<span style="color:${c.mint};">Scape</span></td>
        </tr></table>
        <p style="margin:24px 0 6px;font-size:13px;letter-spacing:0.1em;text-transform:uppercase;color:${c.mint};font-weight:bold;">Enquiry received &#10003;</p>
        <p style="margin:0;font-size:28px;line-height:1.2;font-weight:bold;color:#ffffff;">${greeting}<br><span style="color:${c.amber};">We'll be in touch soon.</span></p>
      </td></tr>

      <tr><td style="padding:26px 32px 6px;font-size:16px;line-height:1.6;color:${c.ink};">
        <p style="margin:0;">A care coordinator will review your enquiry and reply with next steps, usually within <b>${esc(d.reviewTime)}</b>. There's no obligation to travel.</p>
      </td></tr>

      <tr><td style="padding:20px 32px 4px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
          ${step("done", "&#10003;", "Enquiry received", "Today")}
          ${step("next", "2", "Specialist review", `Within ${esc(d.reviewTime)}`)}
          ${step("later", "3", "Your plan &amp; quote", "No obligation")}
        </tr></table>
      </td></tr>

      <tr><td style="padding:22px 32px 4px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${c.sand};border-radius:12px;font-size:14px;color:${c.ink2};">
          <tr><td style="padding:16px 20px;line-height:1.75;">
            <b style="color:${c.ink};">Reference:</b> ${esc(d.reference)}<br>
            <b style="color:${c.ink};">Enquiring about:</b> ${esc(d.topic)}<br>
            <b style="color:${c.ink};">Speciality:</b> ${esc(d.speciality ?? "Not sure yet")}
          </td></tr>
        </table>
      </td></tr>

      <tr><td style="padding:22px 32px 6px;font-size:15px;line-height:1.6;color:${c.ink2};">
        <p style="margin:0 0 16px;"><b style="color:${c.ink};">Have medical reports?</b> Reply to this email and attach them. It helps the specialist give you a faster, clearer answer.</p>
        <a href="${reportsLink}" style="display:inline-block;background:${c.amber};color:${c.forest};text-decoration:none;font-weight:bold;font-size:15px;padding:13px 24px;border-radius:10px;">Send your reports &rarr;</a>
        <p style="margin:14px 0 0;font-size:14px;">Prefer WhatsApp? <a href="https://wa.me/${d.whatsappNumber}" style="color:${c.emeraldText};font-weight:bold;">${esc(d.phoneDisplay)}</a> (please quote ${esc(d.reference)})</p>
      </td></tr>

      <tr><td style="padding:26px 32px 24px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid ${c.line};font-size:12.5px;line-height:1.6;color:${c.muted};">
          <tr><td style="padding-top:16px;">
            <b style="color:${c.forest};">HealScape</b> &middot; Medical navigation &amp; coordination &middot; ${esc(d.location)}<br>
            <a href="${d.siteUrl}" style="color:${c.emeraldText};">${esc(host)}</a> &middot; <a href="mailto:${d.siteEmail}" style="color:${c.emeraldText};">${esc(d.siteEmail)}</a><br>
            Not for emergencies: please contact your local emergency services.<br>
            If you didn't send this enquiry, you can ignore this email.
          </td></tr>
        </table>
      </td></tr>

    </table>
  </td></tr>
</table>
</body>
</html>`;
}

export function confirmationEmailText(d: ConfirmationEmailData) {
  return [
    d.firstName ? `Thank you, ${d.firstName}.` : "Thank you.",
    "",
    `We've received your enquiry (reference ${d.reference}). A care coordinator will review it and reply with next steps, usually within ${d.reviewTime}. There's no obligation to travel.`,
    "",
    `Enquiring about: ${d.topic}`,
    `Speciality: ${d.speciality ?? "Not sure yet"}`,
    "",
    "Have medical reports? Reply to this email and attach them.",
    `Prefer WhatsApp? ${d.phoneDisplay} (please quote ${d.reference}).`,
    "",
    "HealScape does not provide emergency care. In an emergency, please contact your local emergency services.",
    "If you didn't send this enquiry, you can ignore this email.",
    "",
    `HealScape, ${d.location}`,
    d.siteUrl,
  ].join("\n");
}

/* ------------------------------------------------------------------------------------------
 * Team alert (internal). Shows everything the patient typed, so every value is escaped and
 * no patient text is ever used as a link except their email and phone, which are checked.
 * ---------------------------------------------------------------------------------------- */

export type TeamAlertData = {
  reference: string;
  receivedAt: string;
  name: string;
  country: string;
  email: string;
  phone?: string;
  /** Digits only, for wa.me; undefined when the phone isn't usable. */
  phoneDigits?: string;
  topic: string;
  speciality?: string;
  language?: string;
  message?: string;
  pagePath?: string;
  siteUrl: string;
  /** This enquiry in the admin section. */
  enquiryUrl: string;
  /** The admin enquiries list. */
  adminUrl: string;
};

export function teamAlertHtml(d: TeamAlertData) {
  const button = (href: string, label: string, bg: string, fg: string) =>
    `<a href="${esc(href)}" style="display:inline-block;background:${bg};color:${fg};text-decoration:none;font-weight:bold;font-size:14px;padding:11px 18px;border-radius:10px;margin:0 8px 8px 0;">${label}</a>`;
  const row = (label: string, value: string | undefined, html?: string) =>
    value
      ? `<tr>
          <td valign="top" style="padding:9px 0;width:38%;border-bottom:1px solid ${c.line};color:${c.muted};font-size:13.5px;">${label}</td>
          <td valign="top" style="padding:9px 0;border-bottom:1px solid ${c.line};color:${c.ink};font-size:14.5px;font-weight:bold;word-break:break-word;">${html ?? esc(value)}</td>
        </tr>`
      : "";
  const replySubject = encodeURIComponent(`Re: your HealScape enquiry (${d.reference})`);
  const pageUrl = d.pagePath ? `${d.siteUrl}${d.pagePath}` : undefined;

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<title>New enquiry ${esc(d.reference)}</title>
</head>
<body style="margin:0;padding:0;background:${c.page};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(d.name)} (${esc(d.country)}): ${esc(d.topic)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${c.page};padding:24px 12px;font-family:Arial,Helvetica,sans-serif;">
  <tr><td align="center">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid ${c.line};">

      <tr><td style="background:${c.forest};padding:22px 28px 24px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
          <td valign="middle">
            <table role="presentation" cellpadding="0" cellspacing="0"><tr>
              <td valign="middle" style="padding-right:8px;"><img src="${d.siteUrl}/images/email/healscape-mark.png" width="26" height="26" alt="" style="display:block;border:0;width:26px;height:26px;"></td>
              <td valign="middle" style="font-size:18px;font-weight:bold;color:#ffffff;">Heal<span style="color:${c.mint};">Scape</span></td>
            </tr></table>
          </td>
          <td valign="middle" align="right"><span style="display:inline-block;background:${c.amber};color:${c.forest};font-size:12px;font-weight:bold;letter-spacing:0.06em;text-transform:uppercase;padding:6px 12px;border-radius:999px;">New enquiry</span></td>
        </tr></table>
        <p style="margin:20px 0 4px;font-size:24px;line-height:1.25;font-weight:bold;color:#ffffff;">${esc(d.name)}</p>
        <p style="margin:0;font-size:15px;color:${c.mist};">${esc(d.country)} &middot; <span style="color:${c.mint};font-weight:bold;">${esc(d.reference)}</span> &middot; ${esc(d.receivedAt)}</p>
      </td></tr>

      <tr><td style="padding:20px 28px 0;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${c.sand};border-radius:12px;">
          <tr><td style="padding:14px 18px;font-size:15px;line-height:1.5;color:${c.ink};">
            <span style="font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:${c.muted};font-weight:bold;">Enquiring about</span><br>
            <b>${esc(d.topic)}</b> &middot; ${esc(d.speciality ?? "Speciality not sure yet")}
          </td></tr>
        </table>
      </td></tr>

      <tr><td style="padding:18px 28px 6px;">
        ${button(`mailto:${d.email}?subject=${replySubject}`, "Reply by email", c.forest, "#ffffff")}
        ${d.phoneDigits ? button(`https://wa.me/${d.phoneDigits}`, "Open WhatsApp chat", "#107f43", "#ffffff") : ""}
        ${button(d.enquiryUrl, "Open in admin", c.amber, c.forest)}
      </td></tr>

      <tr><td style="padding:10px 28px 0;">
        <p style="margin:0 0 4px;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:${c.emeraldText};font-weight:bold;">Patient details</p>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
          ${row("Email", d.email, `<a href="mailto:${esc(d.email)}" style="color:${c.emeraldText};">${esc(d.email)}</a>`)}
          ${row("Phone / WhatsApp", d.phone)}
          ${row("Preferred language", d.language)}
          ${row("Sent from page", d.pagePath, pageUrl ? `<a href="${esc(pageUrl)}" style="color:${c.emeraldText};font-weight:normal;">${esc(d.pagePath!)}</a>` : undefined)}
        </table>
      </td></tr>

      <tr><td style="padding:20px 28px 6px;">
        <p style="margin:0 0 8px;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:${c.emeraldText};font-weight:bold;">Message</p>
        <div style="background:${c.strip};border-left:4px solid ${c.emerald};border-radius:0 10px 10px 0;padding:14px 16px;font-size:15px;line-height:1.6;color:${c.ink};white-space:pre-wrap;word-break:break-word;">${d.message ? esc(d.message) : `<span style="color:${c.muted};">No message.</span>`}</div>
      </td></tr>

      <tr><td style="padding:22px 28px 22px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid ${c.line};font-size:12.5px;line-height:1.6;color:${c.muted};">
          <tr><td style="padding-top:14px;">
            <b style="color:${c.forest};">Tip:</b> clicking Reply in Gmail answers the patient directly. They've already received a confirmation with reference ${esc(d.reference)}.<br>
            Set the status, assign it and add notes in the <a href="${esc(d.adminUrl)}" style="color:${c.emeraldText};">admin section</a>.<br>
            Internal alert from the enquiry form on ${esc(d.siteUrl.replace(/^https?:\/\//, ""))}. Contains medical information: please don't forward it outside the care team.
          </td></tr>
        </table>
      </td></tr>

    </table>
  </td></tr>
</table>
</body>
</html>`;
}

export function teamAlertText(d: TeamAlertData) {
  return [
    `New enquiry ${d.reference} (${d.receivedAt})`,
    "",
    `Name: ${d.name}`,
    `Country: ${d.country}`,
    `Email: ${d.email}`,
    d.phone && `Phone / WhatsApp: ${d.phone}`,
    `Enquiring about: ${d.topic}`,
    `Speciality: ${d.speciality ?? "Not sure yet"}`,
    d.language && `Preferred language: ${d.language}`,
    d.pagePath && `Sent from page: ${d.pagePath}`,
    "",
    "Message:",
    d.message ?? "(none)",
    "",
    `Open in admin: ${d.enquiryUrl}`,
    "Reply to this email to answer the patient directly.",
  ]
    .filter((l): l is string => typeof l === "string")
    .join("\n");
}

/* ------------------------------------------------------------------------------------------
 * Admin sign-in link.
 * ---------------------------------------------------------------------------------------- */

export type SignInEmailData = { name: string; url: string; minutes: number; siteUrl: string };

export function signInEmailHtml(d: SignInEmailData) {
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light"><title>Sign in to HealScape admin</title></head>
<body style="margin:0;padding:0;background:${c.page};">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${c.page};padding:28px 12px;font-family:Arial,Helvetica,sans-serif;">
  <tr><td align="center">
    <table role="presentation" width="520" cellpadding="0" cellspacing="0" style="max-width:520px;width:100%;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid ${c.line};">
      <tr><td style="background:${c.forest};padding:22px 28px;">
        <table role="presentation" cellpadding="0" cellspacing="0"><tr>
          <td valign="middle" style="padding-right:8px;"><img src="${d.siteUrl}/images/email/healscape-mark.png" width="26" height="26" alt="" style="display:block;border:0;width:26px;height:26px;"></td>
          <td valign="middle" style="font-size:18px;font-weight:bold;color:#ffffff;">Heal<span style="color:${c.mint};">Scape</span> <span style="font-weight:normal;color:${c.mist};font-size:15px;">&middot; Admin</span></td>
        </tr></table>
      </td></tr>
      <tr><td style="padding:26px 28px 8px;font-size:16px;line-height:1.6;color:${c.ink};">
        <p style="margin:0 0 12px;">Hello ${esc(d.name)},</p>
        <p style="margin:0 0 20px;">Use the button below to sign in to the HealScape enquiries dashboard. The link works once and expires in <b>${d.minutes} minutes</b>.</p>
        <a href="${esc(d.url)}" style="display:inline-block;background:${c.amber};color:${c.forest};text-decoration:none;font-weight:bold;font-size:15px;padding:13px 24px;border-radius:10px;">Sign in to admin &rarr;</a>
      </td></tr>
      <tr><td style="padding:20px 28px 24px;font-size:12.5px;line-height:1.6;color:${c.muted};">
        If you didn't ask to sign in, you can ignore this email: nobody can sign in without this link.<br>
        Don't forward this email. Anyone with the link can sign in as you until it expires.
      </td></tr>
    </table>
  </td></tr>
</table>
</body>
</html>`;
}
