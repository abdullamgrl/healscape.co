/*
 * HTML for the patient confirmation email ("Option B: Bold banner", approved Dec 2026).
 * Email apps ignore most CSS, so this uses tables and inline styles only. Pure function with
 * no imports, so it can be previewed outside Next.js.
 */

export type ConfirmationEmailData = {
  /** Language of the site the enquiry came from. Default English. */
  locale?: "en" | "ar";
  /** Already checked by safeFirstName(); undefined means "Hello". */
  firstName?: string;
  reference: string;
  /** Topic and speciality labels, already in the email's language. */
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

/** Text of the patient confirmation, per language. Values are plain text (escaped where used). */
const confirmationStrings = {
  en: {
    subject: (ref: string) => `We've received your enquiry (${ref})`,
    title: "We've received your enquiry",
    preheader: (time: string, ref: string) => `A coordinator will reply within ${time}. Your reference is ${ref}.`,
    received: "Enquiry received",
    thanks: (name?: string) => (name ? `Thank you, ${name}.` : "Thank you."),
    soon: "We'll be in touch soon.",
    intro: (time: string) =>
      `A care coordinator will review your enquiry and reply with next steps, usually within <b>${time}</b>. There's no obligation to travel.`,
    introText: (ref: string, time: string) =>
      `We've received your enquiry (reference ${ref}). A care coordinator will review it and reply with next steps, usually within ${time}. There's no obligation to travel.`,
    step1: ["Enquiry received", "Today"],
    step2: (time: string) => ["Specialist review", `Within ${time}`],
    step3: ["Your plan & quote", "No obligation"],
    reference: "Reference:",
    topic: "Enquiring about:",
    speciality: "Speciality:",
    notSure: "Not sure yet",
    reportsTitle: "Have medical reports?",
    reports: "Reply to this email and attach them. It helps the specialist give you a faster, clearer answer.",
    reportsText: "Have medical reports? Reply to this email and attach them.",
    reportsButton: "Send your reports",
    reportsSubject: (ref: string) => `Medical reports for ${ref}`,
    whatsapp: "Prefer WhatsApp?",
    quote: (ref: string) => `(please quote ${ref})`,
    tagline: "Medical navigation & coordination",
    emergency: "Not for emergencies: please contact your local emergency services.",
    emergencyText: "HealScape does not provide emergency care. In an emergency, please contact your local emergency services.",
    ignore: "If you didn't send this enquiry, you can ignore this email.",
  },
  // DRAFT translation: to be checked by a native Arabic speaker together with the website.
  ar: {
    subject: (ref: string) => `استلمنا استفسارك (\u2066${ref}\u2069)`,
    title: "استلمنا استفسارك",
    preheader: (time: string, ref: string) => `سيرد عليك أحد المنسّقين خلال ${time}. رقمك المرجعي \u2066${ref}\u2069.`,
    received: "تم استلام الاستفسار",
    thanks: (name?: string) => (name ? `شكرًا لك يا ${name}.` : "شكرًا لك."),
    soon: "سنتواصل معك قريبًا.",
    intro: (time: string) =>
      `سيراجع أحد منسّقي الرعاية استفسارك ويرد عليك بالخطوات التالية، عادةً خلال <b>${time}</b>. لا يوجد أي التزام بالسفر.`,
    introText: (ref: string, time: string) =>
      `استلمنا استفسارك (الرقم المرجعي \u2066${ref}\u2069). سيراجعه أحد منسّقي الرعاية ويرد عليك بالخطوات التالية، عادةً خلال ${time}. لا يوجد أي التزام بالسفر.`,
    step1: ["تم استلام الاستفسار", "اليوم"],
    step2: (time: string) => ["مراجعة الطبيب المختص", `خلال ${time}`],
    step3: ["خطتك وعرض السعر", "دون أي التزام"],
    reference: "الرقم المرجعي:",
    topic: "موضوع الاستفسار:",
    speciality: "التخصص:",
    notSure: "لست متأكدًا بعد",
    reportsTitle: "هل لديك تقارير طبية؟",
    reports: "رُدّ على هذه الرسالة وأرفقها. فذلك يساعد الطبيب المختص على إعطائك إجابة أسرع وأوضح.",
    reportsText: "هل لديك تقارير طبية؟ رُدّ على هذه الرسالة وأرفقها.",
    reportsButton: "أرسل تقاريرك",
    reportsSubject: (ref: string) => `Medical reports for ${ref}`,
    whatsapp: "تفضّل واتساب؟",
    quote: (ref: string) => `(يرجى ذكر الرقم المرجعي \u2066${ref}\u2069)`,
    tagline: "تنسيق وإرشاد طبي",
    emergency: "ليست للحالات الطارئة: يرجى الاتصال بخدمات الطوارئ المحلية.",
    emergencyText: "لا تقدّم HealScape رعاية الطوارئ. في حالة الطوارئ، يرجى الاتصال بخدمات الطوارئ المحلية.",
    ignore: "إن لم تكن أنت من أرسل هذا الاستفسار، يمكنك تجاهل هذه الرسالة.",
  },
};

export const confirmationEmailSubject = (d: Pick<ConfirmationEmailData, "locale" | "reference">) =>
  confirmationStrings[d.locale ?? "en"].subject(d.reference);

/** Keeps numbers, emails and references left-to-right inside Arabic text. */
const ltr = (v: string) => `<span dir="ltr">${v}</span>`;

export function confirmationEmailHtml(d: ConfirmationEmailData) {
  const T = confirmationStrings[d.locale ?? "en"];
  const rtl = d.locale === "ar";
  const align = rtl ? "right" : "left";
  const host = d.siteUrl.replace(/^https?:\/\//, "");
  const reportsLink = `mailto:${d.siteEmail}?subject=${encodeURIComponent(T.reportsSubject(d.reference))}`;
  const greeting = esc(T.thanks(d.firstName));
  const ref = ltr(esc(d.reference));
  const time = esc(d.reviewTime);
  const [s2title, s2sub] = T.step2(time);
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
        <b style="color:${c.ink};">${esc(title)}</b><br>${sub}
      </td>`;
  };

  return `<!DOCTYPE html>
<html lang="${rtl ? "ar" : "en"}" dir="${rtl ? "rtl" : "ltr"}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<title>${esc(T.title)}</title>
</head>
<body style="margin:0;padding:0;background:${c.page};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(T.preheader(d.reviewTime, d.reference))}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" dir="${rtl ? "rtl" : "ltr"}" style="background:${c.page};padding:28px 12px;font-family:Arial,Helvetica,sans-serif;text-align:${align};">
  <tr><td align="center">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid ${c.line};">

      <tr><td style="background:${c.forest};padding:28px 32px 30px;">
        <table role="presentation" cellpadding="0" cellspacing="0" dir="ltr" align="${align}"><tr>
          <td valign="middle" style="padding-right:10px;"><img src="${d.siteUrl}/images/email/healscape-mark.png" width="34" height="34" alt="" style="display:block;border:0;width:34px;height:34px;"></td>
          <td valign="middle" style="font-family:Arial,Helvetica,sans-serif;font-size:24px;font-weight:bold;letter-spacing:-0.02em;color:#ffffff;">Heal<span style="color:${c.mint};">Scape</span></td>
        </tr></table>
        <div style="clear:both;"></div>
        <p style="margin:24px 0 6px;font-size:13px;letter-spacing:${rtl ? "0" : "0.1em"};text-transform:uppercase;color:${c.mint};font-weight:bold;">${esc(T.received)} &#10003;</p>
        <p style="margin:0;font-size:28px;line-height:1.3;font-weight:bold;color:#ffffff;">${greeting}<br><span style="color:${c.amber};">${esc(T.soon)}</span></p>
      </td></tr>

      <tr><td style="padding:26px 32px 6px;font-size:16px;line-height:1.6;color:${c.ink};">
        <p style="margin:0;">${T.intro(time)}</p>
      </td></tr>

      <tr><td style="padding:20px 32px 4px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
          ${step("done", "&#10003;", T.step1[0], esc(T.step1[1]))}
          ${step("next", "2", s2title, s2sub)}
          ${step("later", "3", T.step3[0], esc(T.step3[1]))}
        </tr></table>
      </td></tr>

      <tr><td style="padding:22px 32px 4px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${c.sand};border-radius:12px;font-size:14px;color:${c.ink2};">
          <tr><td style="padding:16px 20px;line-height:1.75;">
            <b style="color:${c.ink};">${esc(T.reference)}</b> ${ref}<br>
            <b style="color:${c.ink};">${esc(T.topic)}</b> ${esc(d.topic)}<br>
            <b style="color:${c.ink};">${esc(T.speciality)}</b> ${esc(d.speciality ?? T.notSure)}
          </td></tr>
        </table>
      </td></tr>

      <tr><td style="padding:22px 32px 6px;font-size:15px;line-height:1.6;color:${c.ink2};">
        <p style="margin:0 0 16px;"><b style="color:${c.ink};">${esc(T.reportsTitle)}</b> ${esc(T.reports)}</p>
        <a href="${reportsLink}" style="display:inline-block;background:${c.amber};color:${c.forest};text-decoration:none;font-weight:bold;font-size:15px;padding:13px 24px;border-radius:10px;">${esc(T.reportsButton)} ${rtl ? "&larr;" : "&rarr;"}</a>
        <p style="margin:14px 0 0;font-size:14px;">${esc(T.whatsapp)} <a href="https://wa.me/${d.whatsappNumber}" dir="ltr" style="color:${c.emeraldText};font-weight:bold;">${esc(d.phoneDisplay)}</a> ${esc(T.quote(d.reference))}</p>
      </td></tr>

      <tr><td style="padding:26px 32px 24px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid ${c.line};font-size:12.5px;line-height:1.6;color:${c.muted};">
          <tr><td style="padding-top:16px;">
            <b style="color:${c.forest};">HealScape</b> &middot; ${esc(T.tagline)} &middot; ${esc(d.location)}<br>
            <a href="${d.siteUrl}" style="color:${c.emeraldText};">${esc(host)}</a> &middot; <a href="mailto:${d.siteEmail}" style="color:${c.emeraldText};">${esc(d.siteEmail)}</a><br>
            ${esc(T.emergency)}<br>
            ${esc(T.ignore)}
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
  const T = confirmationStrings[d.locale ?? "en"];
  return [
    T.thanks(d.firstName),
    "",
    T.introText(d.reference, d.reviewTime),
    "",
    `${T.topic} ${d.topic}`,
    `${T.speciality} ${d.speciality ?? T.notSure}`,
    "",
    T.reportsText,
    `${T.whatsapp} ${d.phoneDisplay} ${T.quote(d.reference)}`,
    "",
    T.emergencyText,
    T.ignore,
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
  /** Set when the enquiry came from a non-English version of the site. */
  siteLanguage?: string;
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
          ${row("Site language", d.siteLanguage)}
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
