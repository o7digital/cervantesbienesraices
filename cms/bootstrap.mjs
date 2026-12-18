// Additive provisioning adapted from nathalie-pena-comas/cms/bootstrap.mjs.
// Run only against the dedicated Cervantes development CMS.
import { randomUUID } from "node:crypto";

const {
  STUDIO_CMS_URL,
  ADMIN_EMAIL,
  ADMIN_PASSWORD,
  STUDIO_READ_TOKEN,
  STUDIO_REQUEST_TOKEN,
  TEST_EDITOR_PASSWORD,
} = process.env;
if (
  !STUDIO_CMS_URL ||
  !ADMIN_EMAIL ||
  !ADMIN_PASSWORD ||
  !STUDIO_READ_TOKEN ||
  !STUDIO_REQUEST_TOKEN
)
  throw Error("Missing bootstrap configuration");
let token;
async function api(path, method = "GET", body) {
  const response = await fetch(new URL(path, STUDIO_CMS_URL), {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
    signal: AbortSignal.timeout(30000),
  });
  if (!response.ok)
    throw Error(
      `${method} ${path}: ${response.status} ${await response.text()}`,
    );
  return response.status === 204 ? null : (await response.json()).data;
}
token = (
  await api("/auth/login", "POST", {
    email: ADMIN_EMAIL,
    password: ADMIN_PASSWORD,
  })
).access_token;
const collections = await api("/collections");
const string = (field, options = {}) => ({
  field,
  type: "string",
  schema: { max_length: 255, ...options },
  meta: { interface: "input" },
});
const json = (field) => ({
  field,
  type: "json",
  schema: {},
  meta: { interface: "input-code", options: { language: "json" } },
});
const integer = (field) => ({
  field,
  type: "integer",
  schema: { is_nullable: false },
  meta: { interface: "input" },
});
const date = {
  field: "date_created",
  type: "timestamp",
  schema: {},
  meta: { special: ["date-created"], readonly: true, interface: "datetime" },
};
const actor = {
  field: "user_created",
  type: "uuid",
  schema: {},
  meta: { special: ["user-created"], readonly: true, interface: "input" },
};
async function collection(name, note, fields) {
  if (collections.some((row) => row.collection === name)) return;
  await api("/collections", "POST", {
    collection: name,
    meta: { icon: "edit_document", note, accountability: "all" },
    schema: {},
    fields,
  });
}
await collection(
  "cervantes_revisions",
  "Versiones del sitio y borradores por ruta",
  [
    string("id", { is_primary_key: true, is_nullable: false }),
    string("page", { is_nullable: false }),
    integer("version"),
    json("draft"),
    json("published"),
    string("action"),
    date,
    actor,
  ],
);
await collection(
  "cervantes_access_requests",
  "Solicitudes de acceso Full Admin para aprobación manual",
  [
    string("id", { is_primary_key: true, is_nullable: false }),
    string("name"),
    string("email"),
    string("status", { default_value: "pending" }),
    date,
  ],
);
await collection(
  "cervantes_user_access",
  "Permisos de la aplicación y generación de sesión",
  [
    string("id", { is_primary_key: true, is_nullable: false }),
    string("role", { is_nullable: false }),
    string("status", { is_nullable: false }),
    string("epoch", { is_nullable: false }),
  ],
);
const policies = await api("/policies?limit=-1");
const roles = await api("/roles?limit=-1");
const permissions = await api("/permissions?limit=-1");
async function ensureRole(name, rules, appAccess = false) {
  const policy =
    policies.find((p) => p.name === name) ||
    (await api("/policies", "POST", {
      name,
      admin_access: false,
      app_access: appAccess,
    }));
  const role =
    roles.find((r) => r.name === name) ||
    (await api("/roles", "POST", { name, policies: [{ policy: policy.id }] }));
  for (const [
    collection,
    action,
    fields,
    filter = {},
    validation = {},
  ] of rules) {
    if (
      !permissions.some(
        (p) =>
          p.policy === policy.id &&
          p.collection === collection &&
          p.action === action,
      )
    ) {
      await api("/permissions", "POST", {
        policy: policy.id,
        collection,
        action,
        fields: ["*"],
      });
    }
  }
  return role;
}
const reader = await ensureRole("Cervantes — Sitio publicado", [
  [
    "cervantes_revisions",
    "read",
    ["id", "page", "version", "published", "date_created"],
  ],
  [
    "directus_files",
    "read",
    ["id", "type", "filename_download", "filesize", "storage"],
  ],
  ["cervantes_user_access", "read", ["id", "role", "status", "epoch"]],
]);
const requests = await ensureRole("Cervantes — Solicitud de acceso", [
  ["cervantes_access_requests", "create", ["id", "name", "email", "status"]],
]);
const editor = await ensureRole("Cervantes — Full Admin", [
  ["cervantes_revisions", "read", ["*"]],
  [
    "cervantes_revisions",
    "create",
    ["id", "page", "version", "draft", "published", "action"],
  ],
  [
    "directus_files",
    "read",
    ["id", "type", "filename_download", "filesize", "storage"],
  ],
  [
    "directus_files",
    "create",
    [
      "storage",
      "filename_disk",
      "filename_download",
      "title",
      "type",
      "filesize",
      "width",
      "height",
      "metadata",
      "uploaded_by",
      "folder",
      "description",
      "duration",
      "charset",
      "embed",
      "tags",
      "location",
      "tus_id",
      "tus_data",
    ],
  ],
]);
const users = await api("/users?limit=-1&fields=id,first_name,email,role");
async function serviceUser(name, role, staticToken) {
  const existing = users.find(
    (u) => u.first_name === name && u.role === role.id,
  );
  if (!existing)
    await api("/users", "POST", {
      id: randomUUID(),
      first_name: name,
      role: role.id,
      status: "active",
      token: staticToken,
    });
}
await serviceUser("Cervantes Website", reader, STUDIO_READ_TOKEN);
await serviceUser("Cervantes Requests", requests, STUDIO_REQUEST_TOKEN);
if (
  TEST_EDITOR_PASSWORD &&
  !users.some((u) => u.email === "editor-preview@example.com")
) {
  await api("/users", "POST", {
    first_name: "Editor de pruebas",
    email: "editor-preview@example.com",
    password: TEST_EDITOR_PASSWORD,
    role: editor.id,
    status: "active",
  });
}
const crmRole = roles.find(
  (role) => role.name === "Cervantes — Full Admin + CRM",
);
const managedRoles = [editor.id, crmRole?.id].filter(Boolean);
const accounts = await api("/users?limit=-1&fields=id,email,role,status");
const grants = await api("/items/cervantes_user_access?limit=-1&fields=id");
for (const account of accounts.filter(
  (user) => user.email && managedRoles.includes(user.role),
)) {
  if (!grants.some((grant) => grant.id === account.id))
    await api("/items/cervantes_user_access", "POST", {
      id: account.id,
      role: account.role,
      status: account.status === "active" ? "active" : "suspended",
      epoch: randomUUID(),
    });
}
console.log(
  JSON.stringify({
    editorRole: editor.id,
    collections: ["cervantes_revisions", "cervantes_access_requests"],
  }),
);
