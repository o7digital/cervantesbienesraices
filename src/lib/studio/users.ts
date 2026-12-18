import { randomBytes, randomUUID } from "node:crypto";
import type { APIContext } from "astro";
import {
  accessCollection,
  cms,
  requireSession,
  StudioError,
  userAccess,
  type UserAccess,
} from "./server";

type Session = Awaited<ReturnType<typeof requireSession>>;
type Role = "site" | "crm";
type Account = {
  id: string;
  first_name?: string;
  last_name?: string;
  email: string;
  role: string;
  status: string;
  last_access?: string;
};
type AccessRequest = {
  id: string;
  name: string;
  email: string;
  status: string;
  date_created?: string;
};
const accountFields = "id,first_name,last_name,email,role,status,last_access";
const requests = "/items/cervantes_access_requests";
const validId = /^[a-f\d]{8}-[a-f\d]{4}-[a-f\d]{4}-[a-f\d]{4}-[a-f\d]{12}$/i;
const roleIds = () => ({
  site: process.env.STUDIO_EDITOR_ROLE || "",
  crm: process.env.STUDIO_CRM_EDITOR_ROLE || "",
});
function roleId(role: unknown) {
  const ids = roleIds();
  if ((role !== "site" && role !== "crm") || !ids[role])
    throw new StudioError(400, "Selecciona un permiso válido.");
  return ids[role];
}
const roleOf = (role: string): Role =>
  role === roleIds().crm ? "crm" : "site";
const managed = (account: Account) =>
  Boolean(
    account.email &&
    Object.values(roleIds()).filter(Boolean).includes(account.role) &&
    account.id !== process.env.STUDIO_OWNER_USER_ID,
  );
const cleanEmail = (value: unknown) => {
  if (
    typeof value !== "string" ||
    value.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
  )
    throw new StudioError(400, "Introduce un correo válido.");
  return value.trim().toLowerCase();
};
function cleanName(value: unknown, required: boolean) {
  if (
    typeof value !== "string" ||
    value.length > 120 ||
    (required && !value.trim())
  )
    throw new StudioError(400, "Introduce un nombre válido.");
  return value.trim();
}
const nextPassword = () => randomBytes(24).toString("base64url");
async function owner(context: APIContext) {
  const session = await requireSession(context);
  if (!session.superAdmin)
    throw new StudioError(
      403,
      "Solo el superadministrador puede administrar usuarios.",
    );
  return session;
}
async function findByEmail(
  session: Session,
  email: string,
): Promise<Account | undefined> {
  const rows = await cms(
    `/users?${new URLSearchParams({ "filter[email][_eq]": email, fields: accountFields, limit: "1" })}`,
    session.access,
  );
  return rows[0];
}
async function getManaged(session: Session, id: unknown): Promise<Account> {
  if (typeof id !== "string" || !validId.test(id))
    throw new StudioError(400, "Usuario no válido.");
  const account = (await cms(
    `/users/${id}?fields=${accountFields}`,
    session.access,
  )) as Account;
  if (!managed(account))
    throw new StudioError(
      403,
      "Este usuario no se administra desde Full Admin.",
    );
  return account;
}
async function setAccess(
  session: Session,
  id: string,
  role: string,
  status: string,
) {
  const existing = await userAccess(id, session.access);
  const record = { role, status, epoch: randomUUID() };
  if (existing)
    await cms(`${accessCollection}/${id}`, session.access, "PATCH", record);
  else await cms(accessCollection, session.access, "POST", { id, ...record });
}
function accountSummary(
  account: Account,
  access?: UserAccess,
  isOwner = false,
) {
  return {
    id: account.id,
    firstName: account.first_name || "",
    lastName: account.last_name || "",
    email: account.email,
    role: isOwner ? "owner" : roleOf(account.role),
    status: isOwner
      ? account.status
      : access?.status === "active" &&
          access.role === account.role &&
          account.status === "active"
        ? "active"
        : account.status === "suspended"
          ? "suspended"
          : "pending",
    lastAccess: account.last_access || null,
  };
}
async function createAccount(session: Session, input: any) {
  const email = cleanEmail(input?.email),
    firstName = cleanName(input?.firstName, true),
    lastName = cleanName(input?.lastName || "", false),
    role = roleId(input?.role);
  if (await findByEmail(session, email))
    throw new StudioError(409, "Ya existe una cuenta con este correo.");
  const password = nextPassword();
  const created = (await cms(
    `/users?fields=${accountFields}`,
    session.access,
    "POST",
    {
      email,
      first_name: firstName,
      last_name: lastName,
      password,
      role,
      status: "active",
    },
  )) as Account;
  let warning = "";
  try {
    await setAccess(session, created.id, role, "active");
  } catch {
    warning = "Cuenta creada. Vuelve a activar su acceso desde la lista.";
  }
  return {
    account: accountSummary(
      created,
      await userAccess(created.id, session.access).catch(() => undefined),
    ),
    password,
    warning,
  };
}
export async function listUsers(context: APIContext) {
  const session = await owner(context);
  const ids = Object.values(roleIds()).filter(Boolean);
  const [accounts, grants, pending, self] = await Promise.all([
    cms(
      `/users?${new URLSearchParams({ "filter[role][_in]": ids.join(","), fields: accountFields, limit: "-1", sort: "first_name,last_name" })}`,
      session.access,
    ) as Promise<Account[]>,
    cms(
      `${accessCollection}?fields=id,role,status,epoch&limit=-1`,
      session.access,
    ) as Promise<UserAccess[]>,
    cms(
      `${requests}?fields=id,name,email,status,date_created&sort=-date_created&limit=100`,
      session.access,
    ) as Promise<AccessRequest[]>,
    cms(
      `/users/me?fields=${accountFields}`,
      session.access,
    ) as Promise<Account>,
  ]);
  return {
    accessUrl: process.env.STUDIO_TEAM_ACCESS_URL || "",
    users: [
      accountSummary(self, undefined, true),
      ...accounts
        .filter(
          (row) => managed(row) && row.email !== "editor-preview@example.com",
        )
        .map((row) =>
          accountSummary(
            row,
            grants.find((g) => g.id === row.id),
          ),
        ),
    ],
    requests: pending,
  };
}
export async function manageUsers(context: APIContext, input: any) {
  const session = await owner(context);
  if (input?.action === "create") return createAccount(session, input);
  if (input?.action === "update") {
    const account = await getManaged(session, input.id),
      role = roleId(input.role);
    if (!["active", "suspended"].includes(input.status))
      throw new StudioError(400, "Estado no válido.");
    const firstName = cleanName(input.firstName, true),
      lastName = cleanName(input.lastName || "", false);
    const previous = await userAccess(account.id, session.access);
    const accessChanged =
      account.role !== role ||
      account.status !== input.status ||
      previous?.status !== input.status ||
      previous?.role !== role;
    // Deny access before changing the identity in Directus; a failed update is recoverable by the owner.
    if (accessChanged)
      await setAccess(session, account.id, account.role, "suspended");
    await cms(`/users/${account.id}`, session.access, "PATCH", {
      first_name: firstName,
      last_name: lastName,
      role,
      status: input.status,
    });
    if (accessChanged) await setAccess(session, account.id, role, input.status);
    return { ok: true };
  }
  if (input?.action === "reset") {
    const account = await getManaged(session, input.id),
      password = nextPassword();
    const previous = await userAccess(account.id, session.access);
    const status =
      previous?.status === "active" && account.status === "active"
        ? "active"
        : "suspended";
    await setAccess(session, account.id, account.role, "suspended");
    await cms(`/users/${account.id}?fields=id`, session.access, "PATCH", {
      password,
    });
    let warning = "";
    try {
      await setAccess(session, account.id, account.role, status);
    } catch {
      warning =
        "Contraseña restablecida. Vuelve a activar su acceso desde la lista.";
    }
    return {
      account: accountSummary(
        account,
        await userAccess(account.id, session.access).catch(() => undefined),
      ),
      password,
      warning,
    };
  }
  if (input?.action === "approve" || input?.action === "reject") {
    // This collection predates UUID-only requests and has a string primary key.
    if (typeof input.id !== "string" || !/^[a-zA-Z0-9_-]{1,255}$/.test(input.id))
      throw new StudioError(400, "Solicitud no válida.");
    const request = (await cms(
      `${requests}/${input.id}?fields=id,name,email,status`,
      session.access,
    )) as AccessRequest;
    if (request.status !== "pending")
      throw new StudioError(409, "Esta solicitud ya fue tramitada.");
    if (input.action === "reject") {
      await cms(`${requests}/${input.id}`, session.access, "PATCH", {
        status: "rejected",
      });
      return { ok: true };
    }
    const email = cleanEmail(request.email),
      existing = await findByEmail(session, email);
    let result: any = { ok: true };
    if (existing) {
      if (!managed(existing))
        throw new StudioError(
          403,
          "El correo pertenece a una cuenta protegida.",
        );
      const access = await userAccess(existing.id, session.access);
      if (
        existing.status !== "active" ||
        access?.status !== "active" ||
        access.role !== existing.role
      )
        throw new StudioError(
          409,
          "Activa la cuenta existente antes de aprobar la solicitud.",
        );
    } else {
      const [firstName, ...lastName] = request.name.trim().split(/\s+/);
      result = await createAccount(session, {
        firstName,
        lastName: lastName.join(" "),
        email,
        role: input.role,
      });
      if (result.warning) return result;
    }
    try {
      await cms(`${requests}/${input.id}`, session.access, "PATCH", {
        status: "approved",
      });
    } catch {
      return {
        ...result,
        warning:
          "La cuenta está activa. Vuelve a tramitar la solicitud para registrar la aprobación.",
      };
    }
    return result;
  }
  throw new StudioError(400, "Acción no válida.");
}
