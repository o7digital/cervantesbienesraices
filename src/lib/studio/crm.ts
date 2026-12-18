// Tenant-bound CRM gateway based on Nathalie Studio's crmIdentity/crmTokenFor.
// The client signs into Pulse with their existing personal account; there is no service impersonation.
import type { APIContext } from "astro";
import { createHash } from "node:crypto";
import {
  requireSession,
  sealPrivate,
  unsealPrivate,
  StudioError,
} from "./server";

const cookie = "cervantes_crm";
const tenant = () => process.env.STUDIO_CRM_TENANT_ID;
export const crmConfigured = () => Boolean(tenant());
const base = () =>
  (
    process.env.STUDIO_CRM_API_URL || "https://api.crm.o7digitalgroup.com/api"
  ).replace(/\/$/, "");
async function upstream(
  path: string,
  token?: string,
  method = "GET",
  data?: unknown,
) {
  if (!crmConfigured())
    throw new StudioError(
      503,
      "El tenant Cervantes todavía no está vinculado.",
    );
  const response = await fetch(base() + path, {
    method,
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(data !== undefined ? { "Content-Type": "application/json" } : {}),
    },
    body: data === undefined ? undefined : JSON.stringify(data),
    redirect: "error",
    cache: "no-store",
    signal: AbortSignal.timeout(20000),
  });
  if (!response.ok)
    throw new StudioError(
      [400, 401, 403, 409, 429].includes(response.status)
        ? response.status
        : 502,
      response.status === 401
        ? "Conecta tu cuenta PulseCRM."
        : response.status === 403
          ? "Tu cuenta no tiene permiso en PulseCRM."
          : response.status === 429
            ? "Límite de consultas. Intenta más tarde."
            : "PulseCRM no pudo completar la solicitud.",
    );
  return response.status === 204 ? null : await response.json();
}
async function identity(token: string) {
  const { user } = await upstream("/auth/me", token);
  if (!user || user.tenantId !== tenant() || user.supportImpersonation)
    throw new StudioError(
      403,
      "Esta cuenta no pertenece al tenant Cervantes autorizado.",
    );
  return user;
}
export async function connectCrm(context: APIContext, input: any) {
  const session = await requireSession(context);
  if (
    typeof input.email !== "string" ||
    input.email.length > 254 ||
    typeof input.password !== "string" ||
    input.password.length > 1000
  )
    throw new StudioError(400, "Introduce tus credenciales de PulseCRM.");
  const { token } = await upstream("/auth/login", undefined, "POST", {
    email: input.email,
    password: input.password,
  });
  const user = await identity(token);
  context.cookies.set(
    cookie,
    sealPrivate({ token, owner: session.id, expires: Date.now() + 3600000 }),
    {
      path: "/api/studio/crm",
      httpOnly: true,
      secure: context.url.protocol === "https:",
      sameSite: "strict",
      maxAge: 3600,
    },
  );
  return { name: user.name || user.email, tenantName: user.tenantName };
}
export function disconnectCrm(context: APIContext) {
  context.cookies.delete(cookie, { path: "/api/studio/crm" });
}
async function crmSession(context: APIContext) {
  const session = await requireSession(context);
  let data: { token: string; owner: string; expires: number };
  try {
    data = unsealPrivate(context.cookies.get(cookie)?.value || "");
    if (data.owner !== session.id || data.expires <= Date.now()) throw Error();
  } catch {
    throw new StudioError(401, "Conecta tu cuenta PulseCRM.");
  }
  const user = await identity(data.token);
  return { ...data, user };
}
const readEditorial = ["access", "maps", "drafts"];
const writeEditorial = ["maps", "drafts", "drafts/prepare"];
export async function crmRequest(
  context: APIContext,
  path: string,
  method: string,
  input?: any,
) {
  const { token, user } = await crmSession(context);
  if (path === "session" && method === "GET")
    return { name: user.name || user.email, tenantName: user.tenantName };
  if (path.startsWith("editorial/")) {
    const route = path.slice("editorial/".length);
    if (
      (method === "GET" && readEditorial.includes(route)) ||
      (method === "POST" && writeEditorial.includes(route))
    )
      return upstream("/editorial/" + route, token, method, input);
  }
  if (path === "clients" && method === "GET") {
    const clients = await upstream("/clients", token);
    const rows = Array.isArray(clients) ? clients : clients.items || [];
    return rows.map((row: any) => ({
      id: row.id,
      name: row.name || [row.firstName, row.lastName].filter(Boolean).join(" "),
      email: row.email,
      phone: row.phone,
      status: row.clientStatus || row.status,
      source: row.source,
      createdAt: row.createdAt,
      owner: row.owner?.name,
    }));
  }
  if (path === "buffer" && method === "GET") {
    await upstream("/social/access", token);
    const result = await upstream("/tenant/social/buffer/channels", token);
    return {
      organization: result.organization?.name,
      channels: (result.channels || []).map((row: any) => ({
        id: row.id,
        name: row.displayName || row.name,
        service: row.service,
        paused: row.isQueuePaused,
      })),
    };
  }
  if (path === "social-access" && method === "GET")
    return upstream("/social/access", token);
  if (path === "social-posts" && method === "GET") {
    const rows = await upstream("/social/posts", token);
    return (Array.isArray(rows) ? rows : []).map((row) => ({
      id: row.id,
      title: row.title,
      text: row.text,
      status: row.status,
      scheduledAt: row.scheduledAt,
      timezone: row.timezone,
      deliveries: (row.deliveries || []).map((delivery: any) => ({
        state: delivery.state,
        channel: delivery.channel?.name,
        provider: delivery.channel?.provider,
        publishedAt: delivery.publishedAt,
        remoteUrl: delivery.remoteUrl,
      })),
    }));
  }
  if (path === "campaigns" && method === "GET") return readCampaigns(token);
  if (path === "campaigns" && method === "POST")
    return saveCampaign(token, input);
  throw new StudioError(404, "Acción no disponible.");
}
const fingerprint = (value: unknown) =>
  createHash("sha256").update(JSON.stringify(value)).digest("hex");
async function readCampaigns(token: string) {
  const response = await upstream("/tenant/settings", token);
  if (response.tenantId !== tenant())
    throw new StudioError(403, "El tenant no coincide.");
  const setup = response.settings?.marketingSetup;
  const campaigns = Array.isArray(setup?.newsletterCampaigns)
    ? setup.newsletterCampaigns
    : [];
  const provider = setup?.provider || "NONE";
  const connected =
    provider === "MAILCHIMP"
      ? Boolean(setup?.mailchimp?.apiKeyConfigured)
      : provider === "BREVO"
        ? Boolean(setup?.brevo?.apiKeyConfigured)
        : ["MAILCOW", "SMTP"].includes(provider)
          ? Boolean(setup?.smtp?.passwordConfigured)
          : false;
  return { campaigns, revision: fingerprint(campaigns), provider, connected };
}
function text(value: unknown, max: number) {
  if (typeof value !== "string" || value.length > max)
    throw new StudioError(400, "Revisa los campos de la campaña.");
  return value;
}
function url(value: unknown) {
  const candidate = text(value, 1000);
  if (candidate && !/^https:\/\//i.test(candidate))
    throw new StudioError(400, "Utiliza una URL HTTPS.");
  return candidate;
}
async function saveCampaign(token: string, input: any) {
  const response = await upstream("/tenant/settings", token);
  if (response.tenantId !== tenant())
    throw new StudioError(403, "El tenant no coincide.");
  const setup = response.settings?.marketingSetup || { provider: "NONE" };
  const campaigns = Array.isArray(setup.newsletterCampaigns)
    ? setup.newsletterCampaigns
    : [];
  if (input.revision !== fingerprint(campaigns))
    throw new StudioError(
      409,
      "Las campañas cambiaron. Recarga antes de guardar.",
    );
  const raw = input.campaign || {},
    id = text(raw.id, 100);
  const previous = campaigns.find((row: any) => row.id === id);
  if (!previous && !/^month-20\d{2}-(0[1-9]|1[0-2])(?:-[a-f\d-]+)?$/.test(id))
    throw new StudioError(400, "Mes no válido.");
  if (previous && !["DRAFT", "READY", "APPROVED"].includes(previous.status))
    throw new StudioError(409, "Esta campaña ya está programada o publicada.");
  const events = Array.isArray(raw.events) ? raw.events : [];
  if (events.length > 20)
    throw new StudioError(400, "Máximo 20 eventos por campaña.");
  const campaign = {
    ...previous,
    id,
    month: text(raw.month, 40),
    subject: text(raw.subject, 160),
    preheader: text(raw.preheader, 180),
    headline: text(raw.headline, 180),
    body: text(raw.body, 20000),
    bodyHtml: previous?.body === raw.body ? previous?.bodyHtml || "" : "",
    cta: text(raw.cta, 120),
    ctaUrl: url(raw.ctaUrl),
    heroImage: url(raw.heroImage),
    status: ["DRAFT", "READY", "APPROVED"].includes(raw.status)
      ? raw.status
      : "DRAFT",
    events: events.map((event: any) => ({
      id: text(event.id, 100),
      title: text(event.title, 180),
      date: text(event.date, 160),
      venue: text(event.venue, 180),
      description: text(event.description, 800),
      category: text(event.category, 60),
      url: url(event.url),
      sourceLabel: text(event.sourceLabel, 120),
      imageUrl: url(event.imageUrl || ""),
    })),
  };
  const next = [...campaigns.filter((row: any) => row.id !== id), campaign];
  if (next.length > 12)
    throw new StudioError(400, "El CRM admite hasta 12 campañas.");
  // Preserve existing provider configuration. The CRM itself preserves masked credentials and enforces administrator permissions.
  await upstream("/tenant/settings", token, "PATCH", {
    marketingSetup: { ...setup, newsletterCampaigns: next },
  });
  return readCampaigns(token);
}
