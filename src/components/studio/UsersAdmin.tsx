import { useEffect, useState, type FormEvent } from "react";
import "./users.css";

type User = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: "owner" | "crm" | "site";
  status: string;
  lastAccess?: string | null;
};
type Request = {
  id: string;
  name: string;
  email: string;
  status: string;
  date_created?: string;
};
type UserForm = {
  firstName: string;
  lastName: string;
  email: string;
  role: "crm" | "site";
  status: "active" | "suspended";
};
type Credential = { account: User; password: string; warning?: string };
const blank = (): UserForm => ({
  firstName: "",
  lastName: "",
  email: "",
  role: "crm",
  status: "active",
});
const roleLabel = {
  owner: "Superadministrador",
  crm: "Full Admin + CRM y Olivia",
  site: "Editor del sitio",
};
const statusLabel: Record<string, string> = {
  active: "Activo",
  suspended: "Suspendido",
  pending: "Pendiente",
  approved: "Aprobada",
  rejected: "Rechazada",
};
const fullName = (user: User) =>
  [user.firstName, user.lastName].filter(Boolean).join(" ") || user.email;
const time = (date?: string | null) =>
  date && !Number.isNaN(Date.parse(date))
    ? new Intl.DateTimeFormat("es-MX", {
        timeZone: "America/Mexico_City",
        dateStyle: "short",
        timeStyle: "short",
      }).format(new Date(date))
    : "—";
async function users<T = any>(input?: unknown): Promise<T> {
  const r = await fetch("/api/studio/users", {
    cache: "no-store",
    ...(input === undefined
      ? {}
      : {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(input),
        }),
  });
  const data = await r.json();
  if (!r.ok)
    throw new Error(data.error || "No se pudo completar la operación.");
  return data;
}
export default function UsersAdmin() {
  const [rows, setRows] = useState<User[]>([]),
    [accessUrl, setAccessUrl] = useState(""),
    [requests, setRequests] = useState<Request[]>([]),
    [loading, setLoading] = useState(true),
    [busy, setBusy] = useState(false),
    [notice, setNotice] = useState(""),
    [search, setSearch] = useState(""),
    [form, setForm] = useState<UserForm>(blank),
    [editor, setEditor] = useState<"new" | User | null>(null),
    [credential, setCredential] = useState<Credential | null>(null),
    [reveal, setReveal] = useState(false),
    [requestRole, setRequestRole] = useState<"crm" | "site">("crm");
  async function load() {
    const data = await users<{
      users: User[];
      requests: Request[];
      accessUrl: string;
    }>();
    setRows(data.users);
    setRequests(data.requests);
    setAccessUrl(data.accessUrl);
    setLoading(false);
  }
  useEffect(() => {
    load().catch((e) => {
      setNotice(e.message);
      setLoading(false);
    });
  }, []);
  function open(user?: User) {
    setCredential(null);
    setReveal(false);
    setNotice("");
    setEditor(user || "new");
    setForm(
      user
        ? {
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            role: user.role === "site" ? "site" : "crm",
            status: user.status === "suspended" ? "suspended" : "active",
          }
        : blank(),
    );
  }
  async function action(input: unknown, success: string) {
    setBusy(true);
    setNotice("");
    setCredential(null);
    setReveal(false);
    try {
      const result = await users(input);
      if (result.password) setCredential(result);
      setNotice(result.warning || success);
      setEditor(null);
      await load();
    } catch (e) {
      setNotice((e as Error).message);
      await load().catch(() => {});
    } finally {
      setBusy(false);
    }
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (editor === "new")
      void action(
        { action: "create", ...form },
        "Cuenta creada. Comparte sus credenciales de forma privada.",
      );
    else if (editor)
      void action(
        { action: "update", id: editor.id, ...form },
        "Acceso actualizado.",
      );
  }
  const pending = requests.filter((row) => row.status === "pending");
  const filtered = rows.filter((user) =>
    [fullName(user), user.email, roleLabel[user.role]]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase()),
  );
  function credentialText() {
    if (!credential) return "";
    return `Cervantes Bienes Raíces — Full Admin\n${accessUrl || `${location.origin}/admin`}\nCorreo: ${credential.account.email}\nContraseña inicial: ${credential.password}\nPermisos: ${roleLabel[credential.account.role]}\nComparte este documento exclusivamente con su titular.\n`;
  }
  function download() {
    const url = URL.createObjectURL(
      new Blob([credentialText()], { type: "text/plain;charset=utf-8" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = `Acceso-Cervantes-${credential?.account.firstName || "usuario"}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  }
  return (
    <section className="users-admin">
      <div className="users-header">
        <div>
          <h2>Usuarios y permisos</h2>
          <p>
            Administra las cuentas individuales de Cervantes y sus accesos al
            sitio, PulseCRM y Olivia IA.
          </p>
        </div>
        <div className="users-actions">
          <button
            disabled={loading}
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(
                  accessUrl || `${location.origin}/admin`,
                );
                setNotice("Enlace de acceso copiado.");
              } catch {
                setNotice("No se pudo copiar el enlace de acceso.");
              }
            }}
          >
            Copiar enlace del equipo
          </button>
          <button className="green" onClick={() => open()}>
            + Crear usuario
          </button>
        </div>
      </div>
      <div className="users-metrics">
        {[
          ["Usuarios", rows.length],
          [
            "Accesos activos",
            rows.filter((row) => row.status === "active").length,
          ],
          ["Solicitudes pendientes", pending.length],
        ].map(([label, value]) => (
          <article key={label}>
            <span>{label}</span>
            <strong>{loading ? "…" : value}</strong>
          </article>
        ))}
      </div>
      {notice && (
        <p className="message" role="status">
          {notice}
        </p>
      )}
      {credential && (
        <article className="connection users-credential">
          <div className="page-heading">
            <div>
              <h3>Credenciales de {fullName(credential.account)}</h3>
              <p>
                Guarda la contraseña y compártela de forma privada con su
                titular. Se muestra únicamente al generar el acceso.
              </p>
            </div>
            <button onClick={() => setCredential(null)}>Cerrar</button>
          </div>
          <label>
            Correo
            <input readOnly value={credential.account.email} />
          </label>
          <label>
            Contraseña inicial
            <div className="users-secret">
              <input
                readOnly
                type={reveal ? "text" : "password"}
                value={credential.password}
              />
              <button onClick={() => setReveal(!reveal)}>
                {reveal ? "Ocultar" : "Mostrar"}
              </button>
            </div>
          </label>
          <div className="users-actions">
            <button className="green" onClick={download}>
              Descargar credenciales
            </button>
            <button
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(credentialText());
                  setNotice("Credenciales copiadas.");
                } catch {
                  setNotice("Descarga las credenciales para compartirlas.");
                }
              }}
            >
              Copiar acceso
            </button>
          </div>
        </article>
      )}
      {editor && (
        <article className="connection users-editor">
          <div className="page-heading">
            <h3>
              {editor === "new"
                ? "Crear usuario"
                : `Editar · ${fullName(editor)}`}
            </h3>
            <button onClick={() => setEditor(null)}>Cancelar</button>
          </div>
          <form onSubmit={submit} className="users-form">
            <label>
              Nombre
              <input
                required
                maxLength={120}
                value={form.firstName}
                onChange={(e) =>
                  setForm({ ...form, firstName: e.target.value })
                }
              />
            </label>
            <label>
              Apellido
              <input
                maxLength={120}
                value={form.lastName}
                onChange={(e) => setForm({ ...form, lastName: e.target.value })}
              />
            </label>
            <label>
              Correo electrónico
              <input
                required
                type="email"
                readOnly={editor !== "new"}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </label>
            <label>
              Permisos
              <select
                value={form.role}
                onChange={(e) =>
                  setForm({ ...form, role: e.target.value as "crm" | "site" })
                }
              >
                <option value="crm">Full Admin + CRM y Olivia</option>
                <option value="site">Editor del sitio</option>
              </select>
            </label>
            {editor !== "new" && (
              <label>
                Estado
                <select
                  value={form.status}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      status: e.target.value as "active" | "suspended",
                    })
                  }
                >
                  <option value="active">Activo</option>
                  <option value="suspended">Suspendido</option>
                </select>
              </label>
            )}
            <div className="users-form-submit">
              <button disabled={busy} className="green">
                {editor === "new" ? "Crear cuenta" : "Guardar permisos"}
              </button>
            </div>
          </form>
          <p className="users-caption">
            {form.role === "crm"
              ? "Acceso a edición del sitio, propiedades, CRM Cervantes, Olivia, Mapa mental y marketing."
              : "Edición del sitio y propiedades. Los módulos CRM requieren una identidad autorizada."}
          </p>
        </article>
      )}
      <article className="connection users-list">
        <div className="users-list-heading">
          <h3>Equipo Cervantes</h3>
          <input
            aria-label="Buscar usuarios"
            placeholder="Buscar nombre o correo"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button onClick={() => load().catch((e) => setNotice(e.message))}>
            Actualizar
          </button>
        </div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Usuario</th>
                <th>Permisos</th>
                <th>Estado</th>
                <th>Último acceso</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((row) => (
                <tr key={row.id}>
                  <td>
                    <div className="users-person">
                      <span className="users-avatar">
                        {fullName(row).charAt(0).toUpperCase()}
                      </span>
                      <div>
                        <strong>{fullName(row)}</strong>
                        <small>{row.email}</small>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span
                      className={
                        row.role === "owner" ? "tag blue" : "tag muted"
                      }
                    >
                      {roleLabel[row.role]}
                    </span>
                  </td>
                  <td>
                    <span
                      className={
                        row.status === "active" ? "approved" : "tag muted"
                      }
                    >
                      {statusLabel[row.status] || row.status}
                    </span>
                  </td>
                  <td>{time(row.lastAccess)}</td>
                  <td>
                    {row.role === "owner" ? (
                      <span className="users-caption">Propietario</span>
                    ) : (
                      <div className="users-actions">
                        <button disabled={busy} onClick={() => open(row)}>
                          Editar
                        </button>
                        <button
                          disabled={busy}
                          onClick={() => {
                            if (
                              confirm(
                                `¿Restablecer la contraseña de ${fullName(row)}? Se cerrarán sus sesiones Full Admin.`,
                              )
                            )
                              void action(
                                { action: "reset", id: row.id },
                                "Contraseña restablecida.",
                              );
                          }}
                        >
                          Restablecer contraseña
                        </button>
                        <button
                          disabled={busy}
                          onClick={() => {
                            const status =
                              row.status === "active" ? "suspended" : "active";
                            if (
                              confirm(
                                `${status === "suspended" ? "¿Suspender" : "¿Activar"} el acceso de ${fullName(row)}?`,
                              )
                            )
                              void action(
                                {
                                  action: "update",
                                  id: row.id,
                                  firstName: row.firstName,
                                  lastName: row.lastName,
                                  role: row.role,
                                  status,
                                },
                                status === "suspended"
                                  ? "Acceso suspendido."
                                  : "Acceso activado.",
                              );
                          }}
                        >
                          {row.status === "active" ? "Suspender" : "Activar"}
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!loading && !filtered.length && <p>No se encontraron usuarios.</p>}
        </div>
      </article>
      <article className="connection">
        <div className="page-heading">
          <div>
            <h3>Solicitudes de acceso</h3>
            <p>
              Revisa las solicitudes enviadas desde la pantalla de conexión.
            </p>
          </div>
          <label>
            Permisos para nuevas solicitudes
            <select
              value={requestRole}
              onChange={(e) => setRequestRole(e.target.value as "crm" | "site")}
            >
              <option value="crm">Full Admin + CRM y Olivia</option>
              <option value="site">Editor del sitio</option>
            </select>
          </label>
        </div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Correo</th>
                <th>Fecha</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((row) => (
                <tr key={row.id}>
                  <td>{row.name}</td>
                  <td>{row.email}</td>
                  <td>{time(row.date_created)}</td>
                  <td>{statusLabel[row.status] || row.status}</td>
                  <td>
                    {row.status === "pending" && (
                      <div className="users-actions">
                        <button
                          disabled={busy}
                          className="green"
                          onClick={() =>
                            action(
                              {
                                action: "approve",
                                id: row.id,
                                role: requestRole,
                              },
                              "Solicitud aprobada.",
                            )
                          }
                        >
                          Aprobar
                        </button>
                        <button
                          disabled={busy}
                          onClick={() => {
                            if (confirm("¿Rechazar esta solicitud?"))
                              void action(
                                { action: "reject", id: row.id },
                                "Solicitud rechazada.",
                              );
                          }}
                        >
                          Rechazar
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!loading && !requests.length && <p>No hay solicitudes de acceso.</p>}
        </div>
      </article>
    </section>
  );
}
