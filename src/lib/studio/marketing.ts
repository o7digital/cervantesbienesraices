// Campaign/document structure adapted from Suites Mine campaignWorkspace and mail/page.tsx.
import { parseFragment, type DefaultTreeAdapterMap } from "parse5";
export const months = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
];
export const zone = "America/Mexico_City";
export type EventDraft = {
  id: string;
  title: string;
  date: string;
  venue: string;
  category: string;
  description: string;
  url: string;
  sourceLabel: string;
  imageUrl: string;
};
export type Campaign = {
  id: string;
  month: string;
  sendWindow?: string;
  subject: string;
  preheader: string;
  headline: string;
  body: string;
  bodyHtml?: string;
  cta: string;
  ctaUrl: string;
  heroImage: string;
  status: string;
  events: EventDraft[];
};
export function currentMonth(date = new Date()) {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: zone,
    year: "numeric",
    month: "2-digit",
  }).format(date);
}
export function monthlyDraft(month: string): Campaign {
  const [year, index] = month.split("-");
  const label = months[Number(index) - 1];
  if (!label || !/^20\d{2}$/.test(year)) throw Error("Mes no válido.");
  return {
    id: `month-${month}`,
    month: `${label} ${year}`,
    subject: `Noticias inmobiliarias · ${label} ${year}`,
    preheader: "",
    headline: "Cervantes Bienes Raíces",
    body: "",
    cta: "Ver propiedades",
    ctaUrl: "https://www.cervantesbienesraices.com/listing_06",
    heroImage: "",
    status: "DRAFT",
    events: [],
  };
}
const formatMexico = new Intl.DateTimeFormat("sv-SE", {
  timeZone: zone,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});
export function mexicoLocal(date: string) {
  const parsed = new Date(date);
  return Number.isNaN(parsed.getTime())
    ? ""
    : formatMexico.format(parsed).replace(" ", "T");
}
export function mexicoToUtc(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value))
    throw Error("Fecha y hora no válidas.");
  const wanted = Date.parse(value + "Z");
  let instant = wanted;
  for (let i = 0; i < 3; i++) {
    const local = Date.parse(
      mexicoLocal(new Date(instant).toISOString()) + "Z",
    );
    instant += wanted - local;
  }
  const result = new Date(instant).toISOString();
  if (mexicoLocal(result) !== value) throw Error("Fecha y hora no válidas.");
  return result;
}
export function escapeHtml(value: string) {
  return String(value || "").replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        char
      ]!,
  );
}
const richTags = new Set([
  "p",
  "br",
  "h2",
  "h3",
  "strong",
  "b",
  "em",
  "i",
  "u",
  "s",
  "ul",
  "ol",
  "li",
  "blockquote",
  "a",
]);
export function sanitizeNewsletterHtml(raw: string) {
  function render(node: DefaultTreeAdapterMap["childNode"]): string {
    if (node.nodeName === "#text" && "value" in node)
      return escapeHtml(node.value);
    if (!("tagName" in node) || !("childNodes" in node)) return "";
    const tag = node.tagName;
    if (
      ["script", "style", "iframe", "object", "embed", "svg", "math"].includes(
        tag,
      )
    )
      return "";
    const children = node.childNodes.map(render).join("");
    if (!richTags.has(tag)) return children;
    if (tag === "br") return "<br>";
    if (tag === "a") {
      const href = address(
        node.attrs.find((attr) => attr.name === "href")?.value || "",
      );
      return href ? `<a href="${href}">${children}</a>` : children;
    }
    return `<${tag}>${children}</${tag}>`;
  }
  return parseFragment(raw).childNodes.map(render).join("");
}
export function newsletterParagraphs(body: string) {
  return escapeHtml(body)
    .split(/\n\n+/)
    .map((paragraph) => `<p>${paragraph.replace(/\n/g, "<br>")}</p>`)
    .join("");
}
const address = (url: string) => {
  try {
    return new URL(url).protocol === "https:" ? escapeHtml(url) : "";
  } catch {
    return "";
  }
};
export function newsletterHtml(campaign: Campaign) {
  const e = escapeHtml,
    hero = address(campaign.heroImage),
    cta = address(campaign.ctaUrl),
    content = campaign.bodyHtml
      ? sanitizeNewsletterHtml(campaign.bodyHtml)
      : newsletterParagraphs(campaign.body);
  const events = campaign.events
    .map(
      (event) =>
        `<tr><td style="padding:20px;border-top:1px solid #d6ded9">${address(event.imageUrl) ? `<img src="${address(event.imageUrl)}" alt="${e(event.title)}" width="590" style="width:100%;height:auto">` : ""}<small style="color:#587363">${e(event.category)} · ${e(mexicoLocal(event.date) || event.date)}</small><h2 style="font-family:Georgia,serif;color:#193b2d">${e(event.title)}</h2><p>${e(event.venue)}</p><p>${e(event.description)}</p>${address(event.url) ? `<a href="${address(event.url)}">Más información</a>` : ""}</td></tr>`,
    )
    .join("");
  return `<!doctype html><html lang="es-MX"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${e(campaign.subject)}</title></head><body style="margin:0;background:#edf0ec;font-family:Arial,sans-serif"><div style="display:none;max-height:0;overflow:hidden">${e(campaign.preheader)}</div><table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr><td align="center" style="padding:18px 8px"><table role="presentation" width="650" style="max-width:650px;width:100%;background:#fff" cellspacing="0" cellpadding="0"><tr><td style="padding:30px;background:#18382e;color:#fff"><small>CERVANTES BIENES RAÍCES</small><h1 style="font-family:Georgia,serif;font-size:36px">${e(campaign.headline)}</h1><p>${e(campaign.preheader)}</p></td></tr>${hero ? `<tr><td><img src="${hero}" alt="${e(campaign.headline)}" width="650" style="width:100%;height:auto"></td></tr>` : ""}<tr><td style="padding:26px">${content}${cta ? `<a href="${cta}" style="display:inline-block;background:#196946;color:#fff;padding:12px 20px;text-decoration:none">${e(campaign.cta)}</a>` : ""}</td></tr>${events}<tr><td style="padding:22px;background:#f3f5f0;font-size:12px;color:#456155">Cervantes Bienes Raíces · México<br>Comprueba el enlace de baja del proveedor antes de enviar.</td></tr></table></td></tr></table></body></html>`;
}
