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
