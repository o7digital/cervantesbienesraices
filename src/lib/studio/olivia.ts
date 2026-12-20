import { checkStudioLicense } from "./license";
import type { APIContext } from "astro";
import { crmRequest, delegatedAccess } from "./crm";
import { requireSession, StudioError } from "./server";

const clientCode = "cervantesbienesraices";
type Session = Awaited<ReturnType<typeof requireSession>>;
const validId =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function upstream(session: Session, query = "", input?: unknown) {
  const access=await checkStudioLicense('studio:olivia');
  if(access!==200) throw new StudioError(access,access===403?'Acceso a Olivia suspendido o no autorizado. Contacta a soporte.':'No se pudo verificar el acceso a Olivia. Vuelve a intentarlo.');
  const url = process.env.STUDIO_OLIVIA_API_URL;
  const key = process.env.STUDIO_OLIVIA_INBOX_KEY;
  if (!url || !key)
    throw new StudioError(
      503,
      "La conexión Olivia de Cervantes está pendiente de configurar.",
    );
  const origin = new URL(url);
  if (origin.protocol !== "https:")
    throw new StudioError(503, "Conexión Olivia no válida.");
  const response = await fetch(
    new URL(`/api/internal/cervantes-studio${query}`, origin),
    {
      method: input === undefined ? "GET" : "POST",
      cache: "no-store",
      redirect: "error",
      headers: {
        Authorization: `Bearer ${key}`,
        "x-studio-actor": session.id,
        "x-studio-actor-name": encodeURIComponent(session.name),
        ...(input === undefined ? {} : { "Content-Type": "application/json" }),
      },
      body: input === undefined ? undefined : JSON.stringify(input),
      signal: AbortSignal.timeout(30000),
    },
  );
  const result = await response.json().catch(() => null);
  if (!response.ok || !result) {
    const status = [400, 403, 404, 409, 413, 429].includes(response.status)
      ? response.status
      : 502;
    throw new StudioError(
      status,
      status === 409
        ? "Olivia requiere tomar control o verificar el canal antes de responder."
        : "Olivia no pudo completar la consulta. Vuelve a intentarlo.",
    );
  }
  return result;
}
function verifyConversation(result: any) {
  if (result.conversation?.client_code !== clientCode)
    throw new StudioError(403, "Conversación fuera de Cervantes.");
  return result.conversation;
}
export async function oliviaRequest(
  context: APIContext,
  path: string,
  input?: any,
) {
  const session = await requireSession(context);
  if (!delegatedAccess(session))
    throw new StudioError(
      403,
      "Tu cuenta necesita acceso Olivia de Cervantes.",
    );
  if (input === undefined) {
    if (path === "conversations") {
      const result = await upstream(session);
      if (
        result.clientCode !== clientCode ||
        !Array.isArray(result.conversations) ||
        result.conversations.some((row: any) => row.client_code !== clientCode)
      )
        throw new StudioError(403, "El cliente Olivia no coincide.");
      return result;
    }
    if (path === "profile") {
      const profile = await upstream(session, "?view=profile");
      if (profile.clientCode !== clientCode)
        throw new StudioError(403, "El cliente Olivia no coincide.");
      return profile;
    }
    if (path.startsWith("conversation/")) {
      const id = path.slice("conversation/".length);
      if (!validId.test(id))
        throw new StudioError(400, "Conversación no válida.");
      return {
        conversation: verifyConversation(await upstream(session, `?id=${id}`)),
      };
    }
  } else {
    if (typeof input.id !== "string" || !validId.test(input.id))
      throw new StudioError(400, "Conversación no válida.");
    const id = input.id;
    if (path === "status" && ["ai", "manual", "solved"].includes(input.status))
      return upstream(session, "", {
        id,
        action: "status",
        status: input.status,
      });
    if (
      path === "reply" &&
      typeof input.content === "string" &&
      input.content.trim() &&
      input.content.length <= 12000
    )
      return upstream(session, "", {
        id,
        action: "reply",
        content: input.content,
      });
    if (path === "analyze")
      return upstream(session, "", { id, action: "analyze" });
    if (path === "lead") {
      const conversation = verifyConversation(
        await upstream(session, `?id=${id}`),
      );
      if (
        !(
          conversation.metadata?.type === "lead" ||
          conversation.metadata?.consent === true
        ) ||
        !conversation.visitor_name ||
        !conversation.email
      )
        throw new StudioError(
          400,
          "El visitante debe haber enviado sus datos de contacto para el seguimiento.",
        );
      const workspace = await crmRequest(context, "workspace", "GET");
      const existing = workspace.clients.find(
        (row: any) =>
          row.email?.toLowerCase() === conversation.email.toLowerCase(),
      );
      if (existing) return { id: existing.id, existing: true };
      const notes = [
        "Origen: Olivia IA · Cervantes",
        `Conversación: ${id}`,
        conversation.metadata?.need &&
          `Necesidad: ${conversation.metadata.need}`,
        conversation.metadata?.page && `Página: ${conversation.metadata.page}`,
      ]
        .filter(Boolean)
        .join("\n")
        .slice(0, 4000);
      const created = await crmRequest(context, "workspace/client", "POST", {
        name: String(conversation.visitor_name).slice(0, 120),
        email: conversation.email,
        phone: String(conversation.phone || "").slice(0, 80),
        notes,
      });
      return { id: created.id, existing: false };
    }
  }
  throw new StudioError(404, "Acción Olivia no disponible.");
}
