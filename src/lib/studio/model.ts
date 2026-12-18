export type Content = Record<string, string>;
export type PageContent = { values: Content; editing: boolean };
export type Revision = {
  id: string;
  page: string;
  version: number;
  draft: Content;
  published: Content;
  action: string;
  date_created?: string;
};
export type FieldKind = "text" | "seo" | "image" | "video" | "link" | "alt";

export const pages = [
  "/",
  "/quienes-somos",
  "/servicios",
  "/consultoria",
  "/contact",
  "/anuncios-destacados",
  "/listing_06",
  "/polanco",
  "/condesa",
  "/roma-norte",
  "/blog",
  "/aviso-privacidad",
  ...["en", "fr", "de", "it", "ru"].flatMap((locale) => [
    `/${locale}`,
    `/${locale}/services`,
    `/${locale}/listing_06`,
    `/${locale}/${{ en: "privacy-policy", fr: "politique-confidentialite", de: "datenschutz", it: "politica-privacy", ru: "politika-konfidencialnosti" }[locale]}`,
  ]),
];
export const pagePath = (path: string) => path.replace(/\/+$/, "") || "/";
export function validPage(value: unknown): value is string {
  return typeof value === "string" && pages.includes(value);
}
export const seoFields = {
  "seo.title": "Título SEO",
  "seo.description": "Meta descripción",
  "seo.ogTitle": "Título Open Graph",
  "seo.ogDescription": "Descripción Open Graph",
  "seo.ogImage": "Imagen Open Graph",
};

export function safeUrl(value: string, kind: FieldKind): boolean {
  if (!value || value.length > 2048 || /[\u0000-\u0020\\]/.test(value))
    return false;
  if (value.startsWith("/") && !value.startsWith("//")) return true;
  try {
    const url = new URL(value);
    return (
      url.protocol === "https:" ||
      (kind === "link" && ["mailto:", "tel:"].includes(url.protocol))
    );
  } catch {
    return false;
  }
}
export function cleanValue(kind: FieldKind, value: unknown): string {
  if (typeof value !== "string" || value.length > 12000)
    throw Error("Contenido no válido.");
  if (["image", "video", "link"].includes(kind) && !safeUrl(value, kind))
    throw Error("Introduce una URL HTTPS o una ruta válida del sitio.");
  return value.replace(/\u0000/g, "");
}
