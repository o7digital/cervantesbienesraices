// Tenant-bound CRM gateway based on Nathalie Studio's crmIdentity/crmTokenFor.
// The explicitly authorized site owner and CRM-enabled editors use the tenant-specific Studio connector.
import { checkStudioLicense } from "./license";
import type { APIContext } from "astro";
import { createHash } from "node:crypto";
import { sanitizeNewsletterHtml } from "./marketing";
import {
  requireSession,
  sealPrivate,
  unsealPrivate,
  StudioError,
} from "./server";

const cookie = "cervantes_crm";
const tenant = () => process.env.STUDIO_CRM_TENANT_ID;
export const crmConfigured = () => Boolean(tenant());
const serviceConfigured = () =>
  Boolean(
    process.env.STUDIO_CRM_SERVICE_EMAIL &&
    process.env.STUDIO_CRM_SERVICE_PASSWORD,
  );
type StudioSession = Awaited<ReturnType<typeof requireSession>>;
export function delegatedAccess(session: StudioSession) {
  return (
    session.superAdmin ||
    Boolean(
      process.env.STUDIO_CRM_EDITOR_ROLE &&
      session.role === process.env.STUDIO_CRM_EDITOR_ROLE,
    )
  );
}
export function crmConnectionStatus(session: StudioSession) {
  return {
    configured: crmConfigured(),
    delegated: delegatedAccess(session),
    connectorConfigured: serviceConfigured(),
  };
}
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
  const access=await checkStudioLicense('studio:crm');
  if(access!==200) throw new StudioError(access,access===403?'Acceso al módulo CRM suspendido o no autorizado. Contacta a soporte.':'No se pudo verificar el acceso al CRM. Vuelve a intentarlo.');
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
let delegatedToken:
  { token: string; expires: number; tenantName: string } | undefined;
async function delegatedSession(session: StudioSession) {
  if (!serviceConfigured())
    throw new StudioError(
      503,
      "El conector técnico de Cervantes está pendiente de configuración.",
    );
  if (!delegatedToken || delegatedToken.expires <= Date.now()) {
    const auth = await upstream("/auth/login", undefined, "POST", {
      email: process.env.STUDIO_CRM_SERVICE_EMAIL,
      password: process.env.STUDIO_CRM_SERVICE_PASSWORD,
    });
    const user = await identity(auth.token);
    delegatedToken = {
      token: auth.token,
      expires: Date.now() + 240000,
      tenantName:
        auth.user?.tenantName || user.tenantName || "Cervantes Bienes Raíces",
    };
  }
  const user = await identity(delegatedToken.token);
  return {
    ...delegatedToken,
    user: {
      ...user,
      name: session.name,
      tenantName: delegatedToken.tenantName,
    },
    delegated: true,
  };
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
  if (delegatedAccess(session)) return delegatedSession(session);
  let data: { token: string; owner: string; expires: number };
  try {
    data = unsealPrivate(context.cookies.get(cookie)?.value || "");
    if (data.owner !== session.id || data.expires <= Date.now()) throw Error();
  } catch {
    throw new StudioError(401, "Conecta tu cuenta PulseCRM.");
  }
  const user = await identity(data.token);
  return { ...data, user, delegated: false };
}
const readEditorial = ["access", "maps", "drafts"];
const writeEditorial = ["maps", "drafts", "drafts/prepare"];
export async function crmRequest(
  context: APIContext,
  path: string,
  method: string,
  input?: any,
) {
  const { token, user, delegated } = await crmSession(context);
  if (path === "session" && method === "GET")
    return {
      name: user.name || user.email,
      tenantName: user.tenantName,
      delegated,
    };
  if (path === "workspace" && method === "GET") {
    const [clients, pipelines, stages, deals, tasks] = await Promise.all([
      upstream("/clients", token),
      upstream("/pipelines", token),
      upstream("/stages", token),
      upstream("/deals?view=dashboard", token),
      upstream("/tasks", token),
    ]);
    return { clients, pipelines, stages, deals, tasks };
  }
  if (path === "workspace/client" && method === "POST") {
    const name = text(input?.name, 120).trim();
    const email = text(input?.email || "", 254)
      .trim()
      .toLowerCase();
    const phone = text(input?.phone || "", 80).trim();
    const notes = text(input?.notes || "", 4000).trim();
    if (!name || (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)))
      throw new StudioError(400, "Introduce un nombre y un correo válidos.");
    // Same duplicate check as the existing o7 ARM contact editor.
    const clients = await upstream("/clients", token);
    if (
      clients.some(
        (row: any) =>
          (email && row.email?.toLowerCase() === email) ||
          (!email && phone && row.phone === phone),
      )
    )
      throw new StudioError(
        409,
        "Ya existe un contacto con esos datos. Busca su ficha para continuar.",
      );
    return upstream("/clients", token, "POST", {
      name,
      ...(email ? { email } : {}),
      ...(phone ? { phone } : {}),
      ...(notes ? { notes } : {}),
      clientStatus: "PROSPECT",
    });
  }
  if (path === "workspace/opportunity" && method === "POST") {
    const title = text(input?.title, 200).trim();
    const value = Number(input?.value);
    const pipelineId = uuid(input?.pipelineId);
    const stageId = uuid(input?.stageId);
    const clientId = uuid(input?.clientId);
    if (!title || !Number.isFinite(value) || value < 0)
      throw new StudioError(400, "Introduce un título y un importe válidos.");
    const [pipeline, client] = await Promise.all([
      upstream(`/pipelines/${pipelineId}`, token),
      upstream(`/clients/${clientId}`, token),
    ]);
    if (
      !client?.id ||
      !pipeline?.stages?.some(
        (stage: any) => stage.id === stageId && stage.status === "OPEN",
      )
    )
      throw new StudioError(
        400,
        "Selecciona el contacto y una etapa abierta de este pipeline.",
      );
    return upstream("/deals", token, "POST", {
      title,
      value,
      currency: "MXN",
      pipelineId,
      stageId,
      clientId,
    });
  }
  if (path === "workspace/move" && method === "POST") {
    const id = uuid(input?.dealId);
    const stageId = uuid(input?.stageId);
    const deal = await upstream(`/deals/${id}`, token);
    const pipeline = await upstream(
      `/pipelines/${uuid(deal.pipelineId)}`,
      token,
    );
    if (!pipeline.stages?.some((stage: any) => stage.id === stageId))
      throw new StudioError(400, "Etapa no válida para esta oportunidad.");
    if (deal.stageId === stageId) return deal;
    return upstream(`/deals/${id}/move-stage`, token, "POST", { stageId });
  }
  if (path === "workspace/task" && method === "POST") {
    const clientId = uuid(input?.clientId);
    const title = text(input?.title, 180).trim();
    const dueDate = text(input?.dueDate || "", 40);
    if (!title || (dueDate && Number.isNaN(Date.parse(dueDate))))
      throw new StudioError(400, "Introduce una tarea y fecha válidas.");
    await upstream(`/clients/${clientId}`, token);
    return upstream("/tasks", token, "POST", {
      title,
      clientId,
      status: "PENDING",
      priority: "MEDIUM",
      currency: "MXN",
      ...(dueDate ? { dueDate } : {}),
    });
  }
  if (path === "workspace/task-status" && method === "POST") {
    const id = uuid(input?.taskId);
    if (!["PENDING", "IN_PROGRESS", "DONE"].includes(input?.status))
      throw new StudioError(400, "Estado de tarea no válido.");
    return upstream(`/tasks/${id}`, token, "PATCH", { status: input.status });
  }
  if (path === "connections" && method === "GET") {
    const [settings, editorial, social] = await Promise.all([
      upstream("/tenant/settings", token),
      upstream("/editorial/access", token).catch(() => null),
      upstream("/social", token).catch(() => null),
    ]);
    if (settings.tenantId !== tenant())
      throw new StudioError(403, "El tenant no coincide.");
    const setup = settings.settings?.marketingSetup;
    return {
      tenantName: settings.tenantName,
      provider: setup?.provider || "NONE",
      bufferConfigured: Boolean(setup?.buffer?.apiKeyConfigured),
      bufferOrganization: setup?.buffer?.organizationId || "",
      editorial,
      social: social?.offer || null,
    };
  }
  if (path === "mailchimp/connect" && method === "POST") {
    const siteSession = await requireSession(context);
    if (!siteSession.superAdmin)
      throw new StudioError(
        403,
        "Solo el superadministrador puede configurar Mailchimp.",
      );
    const apiKey = text(input?.apiKey, 400).trim();
    const serverPrefix = apiKey.split("-").at(-1) || "";
    const audienceId = text(input?.audienceId, 120).trim();
    const fromName = text(input?.fromName, 140).trim();
    const replyTo = text(input?.replyTo, 240).trim();
    if (
      !/^[a-z]{2}\d+$/.test(serverPrefix) ||
      !audienceId ||
      !fromName ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(replyTo)
    )
      throw new StudioError(
        400,
        "Revisa la clave, audiencia, remitente y correo de respuesta.",
      );
    const check = await fetch(
      `https://${serverPrefix}.api.mailchimp.com/3.0/lists/${encodeURIComponent(audienceId)}?fields=id%2Cname`,
      {
        headers: {
          Authorization: `Basic ${Buffer.from(`cervantes:${apiKey}`).toString("base64")}`,
        },
        redirect: "error",
        signal: AbortSignal.timeout(15000),
      },
    );
    const audience = await check.json().catch(() => null);
    if (!check.ok || audience?.id !== audienceId)
      throw new StudioError(
        check.status === 401 || check.status === 403 ? check.status : 502,
        "Mailchimp no confirmó la audiencia. Revisa las credenciales.",
      );
    const settings = await upstream("/tenant/settings", token);
    if (settings.tenantId !== tenant())
      throw new StudioError(403, "El tenant no coincide.");
    const setup = settings.settings?.marketingSetup || { provider: "NONE" };
    await upstream("/tenant/settings", token, "PATCH", {
      marketingSetup: {
        ...setup,
        provider: "MAILCHIMP",
        fromName,
        replyTo,
        mailchimp: { ...setup.mailchimp, apiKey, serverPrefix, audienceId },
      },
    });
    return { configured: true, audience: audience.name };
  }
  if (
    (path === "buffer/verify" || path === "buffer/connect") &&
    method === "POST"
  ) {
    const siteSession = await requireSession(context);
    if (!siteSession.superAdmin)
      throw new StudioError(
        403,
        "Solo el superadministrador puede configurar las credenciales de Buffer.",
      );
    const apiKey = text(input?.apiKey, 500).trim();
    if (!apiKey)
      throw new StudioError(400, "Introduce la clave del cliente Cervantes.");
    const response = await fetch("https://api.buffer.com", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query:
          "query GetOrganizations { account { organizations { id name } } }",
      }),
      redirect: "error",
      signal: AbortSignal.timeout(15000),
    });
    const payload = await response.json().catch(() => null);
    const organizations = payload?.data?.account?.organizations;
    if (
      !response.ok ||
      payload?.errors?.length ||
      !Array.isArray(organizations)
    )
      throw new StudioError(
        response.status === 401 || response.status === 403
          ? response.status
          : 502,
        "Buffer no pudo verificar la clave.",
      );
    if (path === "buffer/verify")
      return {
        organizations: organizations.map((org: any) => ({
          id: org.id,
          name: org.name,
        })),
      };
    const organizationId = text(input?.organizationId, 180);
    if (!organizations.some((org: any) => org.id === organizationId))
      throw new StudioError(
        400,
        "Selecciona explícitamente la organización de Cervantes.",
      );
    const settings = await upstream("/tenant/settings", token);
    if (settings.tenantId !== tenant())
      throw new StudioError(403, "El tenant no coincide.");
    const setup = settings.settings?.marketingSetup || { provider: "NONE" };
    await upstream("/tenant/settings", token, "PATCH", {
      marketingSetup: {
        ...setup,
        buffer: { ...setup.buffer, apiKey, organizationId },
      },
    });
    return { configured: true };
  }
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
  if (path === "social-draft" && method === "POST") {
    const clientKey = uuid(input?.clientKey);
    const title = text(input?.title, 180).trim(),
      content = text(input?.text, 5000).trim();
    if (!title || !content)
      throw new StudioError(400, "Escribe un título y el texto del borrador.");
    // Pulse Social stores the draft idempotently; this operation cannot approve or publish it.
    return upstream("/social/posts", token, "POST", {
      clientKey,
      title,
      text: content,
      channelIds: [],
      timezone: "America/Mexico_City",
      options: {},
    });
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
function uuid(value: unknown) {
  if (
    typeof value !== "string" ||
    !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
      value,
    )
  )
    throw new StudioError(400, "Identificador CRM no válido.");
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
    sendWindow: text(raw.sendWindow || "", 180),
    subject: text(raw.subject, 160),
    preheader: text(raw.preheader, 180),
    headline: text(raw.headline, 180),
    body: text(raw.body, 20000),
    bodyHtml:
      typeof raw.bodyHtml === "string"
        ? sanitizeNewsletterHtml(text(raw.bodyHtml, 50000))
        : previous?.body === raw.body
          ? previous?.bodyHtml || ""
          : "",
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
