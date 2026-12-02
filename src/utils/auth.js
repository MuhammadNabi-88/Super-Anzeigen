export const istEmail = (s) => /^\S+@\S+\.\S+$/.test((s || "").trim());

// 0171 1234567 -> +491711234567
export function normalizePhone(input) {
  let p = (input || "").replace(/[\s\-()/.]/g, "");
  if (p.startsWith("00")) p = "+" + p.slice(2);
  else if (p.startsWith("0")) p = "+49" + p.slice(1);
  else if (/^49\d+$/.test(p)) p = "+" + p;
  return /^\+\d{8,15}$/.test(p) ? p : null;
}

export function fehlerText(error) {
  const m = (error?.message || "").toLowerCase();
  if (m.includes("invalid login"))
    return "E-Mail/Telefon oder Passwort stimmt nicht.";
  if (m.includes("already registered") || m.includes("already been registered"))
    return "Für diese Angabe gibt es schon ein Konto. Bitte melde dich an.";
  if (m.includes("not confirmed"))
    return "Bitte bestätige zuerst deine E-Mail über den Link in deinem Postfach.";
  if (m.includes("at least"))
    return "Das Passwort ist zu kurz. Nutze mindestens 8 Zeichen.";
  if (m.includes("rate limit") || m.includes("too many"))
    return "Zu viele Versuche. Bitte warte kurz und versuche es erneut.";
  if (m.includes("token") && m.includes("expired"))
    return "Der Code ist abgelaufen oder falsch. Fordere einen neuen an.";
  if (m.includes("email") && m.includes("invalid"))
    return "Bitte gib eine gültige E-Mail-Adresse ein.";
  if (m.includes("phone") && m.includes("provider"))
    return "Anmeldung per Telefon ist gerade nicht verfügbar. Nutze bitte deine E-Mail.";
  return "Das hat nicht geklappt. Bitte versuche es noch einmal.";
}
