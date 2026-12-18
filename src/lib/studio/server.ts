// Authentication adapted from LC Inmobiliaria src/lib/studio/server.ts.
import {
  createCipheriv,
  createDecipheriv,
  createHash,
  randomBytes,
  randomUUID,
} from "node:crypto";
import type { APIContext } from "astro";
import {
  cleanValue,
  pagePath,
  validPage,
  type Content,
  type Revision,
  type FieldKind,
} from "./model";
import fieldRegistry from "./fields.json";

const cookieName = "cervantes_studio";
export class StudioError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}
const env = (name: string) => process.env[name] || "";
export const configured = () =>
  Boolean(
    env("STUDIO_CMS_URL") &&
    env("STUDIO_READ_TOKEN") &&
    env("STUDIO_EDITOR_ROLE") &&
    env("STUDIO_SESSION_SECRET").length >= 32,
  );
export async function cms(
  path: string,
  token: string,
  method = "GET",
  body?: unknown,
  timeout = 15000,
) {
  if (!env("STUDIO_CMS_URL"))
    throw new StudioError(503, "Full Admin pendiente de configuración.");
  const response = await fetch(new URL(path, env("STUDIO_CMS_URL")), {
    method,
    cache: "no-store",
    signal: AbortSignal.timeout(timeout),
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(body && !(body instanceof FormData)
        ? { "Content-Type": "application/json" }
        : {}),
    },
    ...(body
      ? { body: body instanceof FormData ? body : JSON.stringify(body) }
      : {}),
  });
  if (!response.ok) {
    const status = [400, 401, 403, 409, 413, 429].includes(response.status)
      ? response.status
      : 502;
    throw new StudioError(
      status,
      status === 401
        ? "Inicia sesión de nuevo."
        : status === 403
          ? "Tu cuenta no tiene permiso."
          : status === 429
            ? "Demasiados intentos."
            : "No se pudo completar la operación.",
    );
  }
  return response.status === 204 ? null : (await response.json()).data;
}
type Session = {
  access: string;
  expires: number;
  name: string;
  id: string;
  superAdmin: boolean;
  role: string;
  accessEpoch?: string;
};
// Tokens originate from Directus' authenticated HTTPS login and are kept in an encrypted cookie.
function tokenIdentity(token: string): {
  id: string;
  role: string;
  admin_access: boolean;
} {
  return JSON.parse(Buffer.from(token.split(".")[1], "base64url").toString());
}
function authorizeIdentity(
  identity: ReturnType<typeof tokenIdentity>,
  userId: string,
) {
  if (identity.id !== userId)
    throw new StudioError(403, "Solicita acceso Full Admin.");
  // Only the explicitly provisioned owner may use a Directus administrator account in Full Admin.
  if (identity.admin_access && userId === env("STUDIO_OWNER_USER_ID"))
    return true;
  if (
    !identity.admin_access &&
    [env("STUDIO_EDITOR_ROLE"), env("STUDIO_CRM_EDITOR_ROLE")]
      .filter(Boolean)
      .includes(identity.role)
  )
    return false;
  throw new StudioError(403, "Solicita acceso Full Admin.");
}
export const accessCollection = "/items/cervantes_user_access";
export type UserAccess = {
  id: string;
  role: string;
  status: string;
  epoch: string;
};
export async function userAccess(
  id: string,
  access = env("STUDIO_READ_TOKEN"),
): Promise<UserAccess | undefined> {
  const rows = await cms(
    `${accessCollection}?${new URLSearchParams({ "filter[id][_eq]": id, fields: "id,role,status,epoch", limit: "1" })}`,
    access,
  );
  return rows[0];
}
async function activeIdentity(
  token: string,
  userId: string,
  identity: ReturnType<typeof tokenIdentity>,
) {
  const superAdmin = authorizeIdentity(identity, userId);
  if (superAdmin) {
    const user = await cms("/users/me?fields=id,role,status", token);
    if (user.status !== "active" || user.role !== identity.role)
      throw new StudioError(403, "Tu acceso cambió. Inicia sesión de nuevo.");
    return { superAdmin, accessEpoch: undefined };
  }
  // API-only Directus users cannot read their role or status. A server-side
  // entitlement record also invalidates sessions issued before access changes.
  const record = await userAccess(userId);
  if (
    !record ||
    record.status !== "active" ||
    record.role !== identity.role ||
    !record.epoch
  )
    throw new StudioError(
      403,
      "Tu acceso Full Admin está desactivado o pendiente de autorización.",
    );
  return { superAdmin, accessEpoch: record.epoch };
}
function key() {
  if (!configured())
    throw new StudioError(503, "Full Admin pendiente de configuración.");
  return createHash("sha256").update(env("STUDIO_SESSION_SECRET")).digest();
}
export function sealPrivate(session: unknown) {
  const iv = randomBytes(12),
    cipher = createCipheriv("aes-256-gcm", key(), iv);
  return Buffer.concat([
    iv,
    cipher.update(JSON.stringify(session)),
    cipher.final(),
    cipher.getAuthTag(),
  ]).toString("base64url");
}
export function unsealPrivate<T>(raw: string): T {
  const bytes = Buffer.from(raw, "base64url");
  const decipher = createDecipheriv(
    "aes-256-gcm",
    key(),
    bytes.subarray(0, 12),
  );
  decipher.setAuthTag(bytes.subarray(-16));
  return JSON.parse(
    Buffer.concat([
      decipher.update(bytes.subarray(12, -16)),
      decipher.final(),
    ]).toString(),
  );
}
export async function requireSession(context: APIContext): Promise<Session> {
  let session: Session;
  try {
    session = unsealPrivate<Session>(
      context.cookies.get(cookieName)?.value || "",
    );
    if (session.expires <= Date.now()) throw Error();
  } catch {
    throw new StudioError(401, "Inicia sesión para continuar.");
  }
  const user = await cms("/users/me?fields=id", session.access);
  const identity = tokenIdentity(session.access);
  if (user.id !== session.id)
    throw new StudioError(403, "Solicita acceso Full Admin.");
  const active = await activeIdentity(session.access, user.id, identity);
  if (!active.superAdmin && active.accessEpoch !== session.accessEpoch)
    throw new StudioError(401, "Tu acceso cambió. Inicia sesión de nuevo.");
  return {
    ...session,
    role: identity.role,
    superAdmin: active.superAdmin,
  };
}
export async function login(context: APIContext, body: any) {
  if (!configured())
    throw new StudioError(503, "Full Admin pendiente de configuración.");
  if (
    typeof body.email !== "string" ||
    body.email.length > 254 ||
    typeof body.password !== "string" ||
    body.password.length > 1000
  )
    throw new StudioError(400, "Revisa tu correo y contraseña.");
  const email = body.email.trim().toLowerCase();
  if (!email || !body.password)
    throw new StudioError(400, "Introduce tu correo y contraseña.");
  let auth;
  try {
    auth = await cms("/auth/login", "", "POST", {
      email,
      password: body.password,
      mode: "json",
    });
  } catch (error) {
    if (error instanceof StudioError && error.status === 401)
      throw new StudioError(
        401,
        "Correo o contraseña incorrectos. Comprueba tus datos.",
      );
    throw error;
  }
  const user = await cms("/users/me?fields=id", auth.access_token);
  const identity = tokenIdentity(auth.access_token);
  const active = await activeIdentity(auth.access_token, user.id, identity);
  const session = {
    access: auth.access_token,
    expires: Date.now() + auth.expires,
    name: email,
    id: user.id,
    role: identity.role,
    ...active,
  };
  context.cookies.set(cookieName, sealPrivate(session), {
    path: "/",
    httpOnly: true,
    secure: context.url.protocol === "https:",
    sameSite: "strict",
    maxAge: Math.floor(auth.expires / 1000),
  });
  return { name: session.name, superAdmin: session.superAdmin };
}
export function logout(context: APIContext) {
  context.cookies.delete(cookieName, { path: "/" });
}
export function assertOrigin(context: APIContext) {
  if (context.request.headers.get("origin") !== context.url.origin)
    throw new StudioError(403, "Origen no autorizado.");
}
const collection = "/items/cervantes_revisions";
const latestPath = (page: string, fields: string) =>
  `${collection}?${new URLSearchParams({ "filter[page][_eq]": page, sort: "-version", limit: "1", fields })}`;
export async function latest(
  page: string,
  access: string,
): Promise<Revision | undefined> {
  return (await cms(latestPath(page, "*"), access))[0];
}
export async function published(page: string): Promise<Content> {
  if (!configured()) return {};
  try {
    const result = await cms(
      latestPath(page, "published"),
      env("STUDIO_READ_TOKEN"),
      "GET",
      undefined,
      2500,
    );
    return result[0]?.published || {};
  } catch {
    return {};
  }
}
export async function getPageContent(context: APIContext) {
  const page = pagePath(context.url.pathname);
  if (!validPage(page)) return { values: {}, editing: false };
  if (context.url.searchParams.has("studio-preview")) {
    const session = await requireSession(context);
    const row = await latest(page, session.access);
    return { values: row?.draft || {}, editing: true };
  }
  return { values: await published(page), editing: false };
}
export async function saveRevision(
  page: string,
  expected: number,
  changes: unknown,
  action: "draft" | "publish" | "restore",
  session: Session,
) {
  if (
    !validPage(page) ||
    !Number.isInteger(expected) ||
    expected < 0 ||
    !changes ||
    typeof changes !== "object" ||
    Array.isArray(changes)
  )
    throw new StudioError(400, "Solicitud no válida.");
  const previous = await latest(page, session.access);
  if ((previous?.version || 0) !== expected)
    throw new StudioError(
      409,
      "Otra persona guardó cambios. Recarga antes de continuar.",
    );
  const draft = { ...(previous?.draft || {}) };
  const registry = fieldRegistry as Record<string, FieldKind>;
  for (const [field, value] of Object.entries(changes)) {
    const kind = registry[field];
    if (!kind) throw new StudioError(400, "Campo desconocido.");
    if (value === null) {
      delete draft[field];
      continue;
    }
    try {
      draft[field] = cleanValue(kind, value);
    } catch (error) {
      throw new StudioError(400, (error as Error).message);
    }
  }
  if (JSON.stringify(draft).length > 180000)
    throw new StudioError(413, "La página supera el límite de contenido.");
  const version = expected + 1;
  const record = {
    id: `${page}:${version}`,
    page,
    version,
    draft,
    published: action === "publish" ? draft : previous?.published || {},
    action,
  };
  // The deterministic primary key makes concurrent saves of the same base version mutually exclusive.
  try {
    return await cms(collection, session.access, "POST", record);
  } catch (error) {
    const current = await latest(page, session.access);
    if ((current?.version || 0) !== expected)
      throw new StudioError(
        409,
        "Otra persona guardó cambios. Recarga antes de continuar.",
      );
    throw error;
  }
}
export async function history(page: string, session: Session) {
  return cms(
    `${collection}?${new URLSearchParams({ "filter[page][_eq]": page, sort: "-version", limit: "50", fields: "id,version,action,date_created,user_created,draft" })}`,
    session.access,
  );
}
export async function requestAccess(body: any) {
  if (!env("STUDIO_REQUEST_TOKEN"))
    throw new StudioError(503, "Solicitudes pendientes de configuración.");
  if (
    typeof body.name !== "string" ||
    body.name.trim().length < 2 ||
    body.name.length > 120 ||
    typeof body.email !== "string" ||
    body.email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)
  )
    throw new StudioError(400, "Introduce tu nombre y correo válidos.");
  await cms(
    "/items/cervantes_access_requests",
    env("STUDIO_REQUEST_TOKEN"),
    "POST",
    {
      id: randomUUID(),
      name: body.name.trim(),
      email: body.email.trim().toLowerCase(),
      status: "pending",
    },
  );
  return { pending: true };
}
export function json(data: unknown, status = 200) {
  return Response.json(data, {
    status,
    headers: {
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
export function errorResponse(error: unknown) {
  return error instanceof StudioError
    ? json({ error: error.message }, error.status)
    : json(
        { error: "El servicio no está disponible. Intenta nuevamente." },
        503,
      );
}
