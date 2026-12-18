import { useCallback, useEffect, useState, type FormEvent } from "react";
import Workspace from "./mindmap/Workspace";
import NewsletterDocument from "./NewsletterDocument";
import MarketingCalendar, {
  type CalendarPublication,
} from "./MarketingCalendar";
import "./mindmap/mindmap.css";
import {
  currentMonth,
  monthlyDraft,
  newsletterHtml,
  mexicoLocal,
  mexicoToUtc,
  type Campaign,
  type EventDraft,
} from "@/lib/studio/marketing";

async function crm<T = any>(
  path: string,
  body?: unknown,
  method?: string,
): Promise<T> {
  const response = await fetch("/api/studio/crm/" + path, {
    method: method || (body ? "POST" : "GET"),
    cache: "no-store",
    ...(body !== undefined
      ? {
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        }
      : {}),
  });
  const result = await response.json();
  if (!response.ok)
    throw Error(result.error || "No se pudo acceder a PulseCRM.");
  return result;
}
function Connect({ onConnected }: { onConnected: () => void }) {
  const [configured, setConfigured] = useState<boolean | null>(null),
    [message, setMessage] = useState(""),
    [busy, setBusy] = useState(false);
  useEffect(() => {
    crm("status")
      .then((result) => setConfigured(result.configured))
      .catch((error) => setMessage(error.message));
  }, []);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      await crm(
        "connect",
        Object.fromEntries(new FormData(event.currentTarget)),
      );
      onConnected();
    } catch (error) {
      setMessage((error as Error).message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <article className="connection">
      <h3>Conectar PulseCRM</h3>
      <p>
        Utiliza tu cuenta existente de Cervantes. El acceso está sujeto al
        tenant y los permisos de tu identidad.
      </p>
      {configured === false ? (
        <span className="tag muted">
          Identificador del tenant pendiente de validar
        </span>
      ) : (
        configured && (
          <form className="crm-login" onSubmit={submit}>
            <label>
              Correo
              <input
                type="email"
                name="email"
                required
                autoComplete="username"
              />
            </label>
            <label>
              Contraseña
              <input
                type="password"
                name="password"
                required
                autoComplete="current-password"
              />
            </label>
            <button className="green" disabled={busy}>
              Conectar cuenta
            </button>
          </form>
        )
      )}
      {message && (
        <p role="alert" className="message">
          {message}
        </p>
      )}
      <a
        href="https://crm.o7digitalgroup.com/"
        target="_blank"
        rel="noreferrer"
      >
        Abrir CRM ↗
      </a>
    </article>
  );
}
// A tenant-scoped view of PulseCRM's actual pipeline, prospects and tasks.
// The read/write contract follows the o7 ARM Studio's contact and relation workspace.
type CrmContact = {
  id: string;
  name: string;
  firstName?: string;
  email?: string;
  phone?: string;
  clientStatus?: string;
  notes?: string;
};
type CrmStage = {
  id: string;
  pipelineId: string;
  name: string;
  status: string;
  position: number;
};
type CrmDeal = {
  id: string;
  title: string;
  stageId: string;
  pipelineId: string;
  clientId?: string;
  value?: number | string;
  currency?: string;
  client?: CrmContact;
};
type CrmTask = {
  id: string;
  title: string;
  dueDate?: string;
  status: string;
  client?: CrmContact;
};
type CrmWorkspace = {
  clients: CrmContact[];
  pipelines: { id: string; name: string; isDefault: boolean }[];
  stages: CrmStage[];
  deals: CrmDeal[];
  tasks: CrmTask[];
};
function Prospects() {
  const [workspace, setWorkspace] = useState<CrmWorkspace | null>(null);
  const [view, setView] = useState<"pipeline" | "contacts" | "tasks">(
    "pipeline",
  );
  const [pipelineId, setPipelineId] = useState("");
  const [form, setForm] = useState<"contact" | "deal" | "task" | null>(null);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const load = useCallback(async () => {
    const result = await crm<CrmWorkspace>("workspace");
    setWorkspace(result);
    setPipelineId(
      (current) =>
        current ||
        result.pipelines.find((row) => row.isDefault)?.id ||
        result.pipelines[0]?.id ||
        "",
    );
  }, []);
  useEffect(() => {
    load().catch((error) => setMessage(error.message));
  }, [load]);
  const [propertyReference, setPropertyReference] = useState("");
  useEffect(() => {
    const id = new URLSearchParams(location.search).get("property");
    if (id && /^[a-zA-Z0-9-]{1,40}$/.test(id)) {
      setPropertyReference(
        `Anuncio EasyBroker: ${id} · https://www.cervantesbienesraices.com/property/${encodeURIComponent(id)}`,
      );
      setForm("contact");
    }
  }, []);
  async function action(path: string, body: unknown) {
    setBusy(true);
    setMessage("");
    try {
      await crm(path, body);
      await load();
      setForm(null);
      setMessage("Cambios guardados en PulseCRM.");
    } catch (error) {
      setMessage((error as Error).message);
    } finally {
      setBusy(false);
    }
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    void action(
      form === "contact"
        ? "workspace/client"
        : form === "task"
          ? "workspace/task"
          : "workspace/opportunity",
      form === "contact"
        ? data
        : form === "task"
          ? {
              ...data,
              dueDate: data.dueDate ? mexicoToUtc(String(data.dueDate)) : "",
            }
          : { ...data, pipelineId, value: Number(data.value) },
    );
  }
  if (!workspace)
    return <p role="status">{message || "Cargando el CRM de Cervantes…"}</p>;
  const { clients, pipelines, stages, deals, tasks } = workspace;
  const columns = stages
    .filter((stage) => stage.pipelineId === pipelineId)
    .sort((a, b) => a.position - b.position);
  const money = (value: unknown, currency = "MXN") =>
    new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(Number(value) || 0);
  return (
    <section className="pulse-workspace">
      <div className="page-heading">
        <div>
          <h2>CRM · Cervantes Bienes Raíces</h2>
          <p>Contactos, oportunidades y seguimiento en tu espacio PulseCRM.</p>
        </div>
        <button
          onClick={() => load().catch((error) => setMessage(error.message))}
        >
          Actualizar datos
        </button>
      </div>
      <div className="pulse-metrics">
        <article>
          <span>Prospectos</span>
          <strong>
            {clients.filter((row) => row.clientStatus === "PROSPECT").length}
          </strong>
        </article>
        <article>
          <span>Contactos</span>
          <strong>{clients.length}</strong>
        </article>
        <article>
          <span>Oportunidades</span>
          <strong>{deals.length}</strong>
        </article>
        <article>
          <span>Tareas abiertas</span>
          <strong>{tasks.filter((row) => row.status !== "DONE").length}</strong>
        </article>
      </div>
      <div className="pulse-toolbar">
        <div className="segmented">
          <button
            className={view === "pipeline" ? "active" : ""}
            onClick={() => setView("pipeline")}
          >
            Pipeline
          </button>
          <button
            className={view === "contacts" ? "active" : ""}
            onClick={() => setView("contacts")}
          >
            Contactos
          </button>
          <button
            className={view === "tasks" ? "active" : ""}
            onClick={() => setView("tasks")}
          >
            Tareas
          </button>
        </div>
        <button onClick={() => setForm("contact")}>+ Prospecto</button>
        <button onClick={() => setForm(clients.length ? "task" : "contact")}>
          + Tarea
        </button>
        <button
          className="green"
          onClick={() => setForm(clients.length ? "deal" : "contact")}
        >
          + Oportunidad
        </button>
      </div>
      {message && (
        <p className="message" role="status">
          {message}
        </p>
      )}
      {form && (
        <article className="connection pulse-create">
          <div className="page-heading">
            <h3>
              {form === "contact"
                ? "Nuevo prospecto"
                : form === "task"
                  ? "Nueva tarea"
                  : "Nueva oportunidad"}
            </h3>
            <button onClick={() => setForm(null)}>Cerrar</button>
          </div>
          <form onSubmit={submit} className="event-fields">
            {form === "contact" ? (
              <>
                <label>
                  Nombre
                  <input name="name" maxLength={120} required />
                </label>
                <label>
                  Correo
                  <input name="email" type="email" />
                </label>
                <label>
                  Teléfono
                  <input name="phone" type="tel" />
                </label>
                <label>
                  Referencias de propiedad / notas
                  <textarea
                    name="notes"
                    maxLength={4000}
                    defaultValue={propertyReference}
                  />
                </label>
              </>
            ) : (
              <>
                <label>
                  Título
                  <input name="title" required maxLength={200} />
                </label>
                <label>
                  Contacto
                  <select name="clientId" required>
                    {clients.map((row) => (
                      <option value={row.id} key={row.id}>
                        {row.firstName} {row.name}
                      </option>
                    ))}
                  </select>
                </label>
                {form === "task" ? (
                  <label>
                    Fecha de seguimiento (México)
                    <input name="dueDate" type="datetime-local" />
                  </label>
                ) : (
                  <>
                    {" "}
                    <label>
                      Importe (MXN)
                      <input
                        name="value"
                        type="number"
                        min="0"
                        step="0.01"
                        defaultValue="0"
                        required
                      />
                    </label>
                    <label>
                      Etapa
                      <select name="stageId" required>
                        {columns
                          .filter((row) => row.status === "OPEN")
                          .map((row) => (
                            <option key={row.id} value={row.id}>
                              {row.name}
                            </option>
                          ))}
                      </select>
                    </label>
                  </>
                )}
              </>
            )}
            <button className="green" disabled={busy}>
              Guardar en PulseCRM
            </button>
          </form>
        </article>
      )}
      {view === "pipeline" ? (
        <>
          <label className="pulse-pipeline-selector">
            Pipeline
            <select
              value={pipelineId}
              onChange={(event) => setPipelineId(event.target.value)}
            >
              {pipelines.map((row) => (
                <option key={row.id} value={row.id}>
                  {row.name}
                </option>
              ))}
            </select>
          </label>
          <div className="pulse-board">
            {columns.map((stage) => {
              const rows = deals.filter((deal) => deal.stageId === stage.id);
              return (
                <section className="pulse-stage" key={stage.id}>
                  <header>
                    <h3>{stage.name}</h3>
                    <span>{rows.length}</span>
                  </header>
                  <p className="pulse-stage-value">
                    {money(
                      rows.reduce(
                        (sum, deal) => sum + (Number(deal.value) || 0),
                        0,
                      ),
                    )}
                  </p>
                  {rows.map((deal) => (
                    <article className="pulse-deal" key={deal.id}>
                      <strong>{deal.title}</strong>
                      <span>{money(deal.value, deal.currency)}</span>
                      <small>{deal.client?.name}</small>
                      <label>
                        Etapa
                        <select
                          value={deal.stageId}
                          disabled={busy}
                          onChange={(e) =>
                            void action("workspace/move", {
                              dealId: deal.id,
                              stageId: e.target.value,
                            })
                          }
                        >
                          {columns.map((row) => (
                            <option key={row.id} value={row.id}>
                              {row.name}
                            </option>
                          ))}
                        </select>
                      </label>
                    </article>
                  ))}
                  {!rows.length && (
                    <p className="pulse-empty">Sin oportunidades</p>
                  )}
                </section>
              );
            })}
          </div>
        </>
      ) : view === "contacts" ? (
        <article className="connection">
          <label>
            Buscar contactos
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Nombre, correo o teléfono"
            />
          </label>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Correo</th>
                  <th>Teléfono</th>
                  <th>Estado</th>
                  <th>Notas</th>
                </tr>
              </thead>
              <tbody>
                {clients
                  .filter((row) =>
                    [row.name, row.email, row.phone]
                      .join(" ")
                      .toLowerCase()
                      .includes(search.toLowerCase()),
                  )
                  .map((row) => (
                    <tr key={row.id}>
                      <td>
                        {row.firstName} {row.name}
                      </td>
                      <td>{row.email || "—"}</td>
                      <td>{row.phone || "—"}</td>
                      <td>{row.clientStatus || "—"}</td>
                      <td>{row.notes || "—"}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
          {!clients.length && (
            <p>
              El tenant todavía no contiene contactos. Añade un prospecto para
              iniciar su seguimiento.
            </p>
          )}
        </article>
      ) : (
        <article className="connection">
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Tarea</th>
                  <th>Cliente</th>
                  <th>Fecha</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {tasks.map((row) => (
                  <tr key={row.id}>
                    <td>{row.title}</td>
                    <td>{row.client?.name || "—"}</td>
                    <td>
                      {row.dueDate
                        ? new Date(row.dueDate).toLocaleDateString("es-MX")
                        : "—"}
                    </td>
                    <td>
                      <select
                        value={row.status}
                        disabled={busy}
                        onChange={(e) =>
                          void action("workspace/task-status", {
                            taskId: row.id,
                            status: e.target.value,
                          })
                        }
                      >
                        <option value="PENDING">Pendiente</option>
                        <option value="IN_PROGRESS">En progreso</option>
                        <option value="DONE">Completada</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {!tasks.length && <p>No hay tareas registradas en PulseCRM.</p>}
        </article>
      )}
    </section>
  );
}
function Mindmap() {
  const transport = useCallback(
    <T,>(path: string, body?: unknown, method?: string) =>
      crm<T>("editorial/" + path, body, method),
    [],
  );
  return (
    <Workspace
      transport={transport}
      brand="Cervantes Bienes Raíces"
      language="es"
      topics={[
        "Propiedades destacadas",
        "Inversión",
        "Compra y renta",
        "Avalúos",
        "Captación",
        "Eventos inmobiliarios",
      ]}
      authors={["Equipo Cervantes"]}
      editorLinks={[{ label: "Studio Mailing", href: "/admin?module=mailing" }]}
    />
  );
}
type ConnectionState = {
  tenantName: string;
  provider: string;
  bufferConfigured: boolean;
  bufferOrganization: string;
  editorial?: { enabled: boolean; status: string };
  social?: { enabled: boolean; status: string };
};
export function CrmConnectionsPanel() {
  const [state, setState] = useState<ConnectionState | null>(null),
    [message, setMessage] = useState("Consultando el tenant de Cervantes…");
  useEffect(() => {
    crm<ConnectionState>("connections")
      .then((result) => {
        setState(result);
        setMessage("");
      })
      .catch((error) => setMessage(error.message));
  }, []);
  return (
    <>
      <article className="connection">
        <h3>PulseCRM</h3>
        {state ? (
          <>
            <span className="approved">● Conectado · {state.tenantName}</span>
            <p>
              El contacto, pipeline y seguimiento se guardan en el CRM
              existente.
            </p>
          </>
        ) : (
          <p role="status">{message}</p>
        )}
      </article>
      <article className="connection">
        <h3>Mapa mental</h3>
        <span className={`tag ${state?.editorial?.enabled ? "blue" : "muted"}`}>
          {state?.editorial?.enabled
            ? "Habilitado"
            : state
              ? state.editorial?.status || "Pendiente"
              : "Consultando"}
        </span>
        <p>Derechos del tenant en PulseCRM.</p>
      </article>
      <article className="connection">
        <h3>Marketing · Buffer</h3>
        <span className="tag muted">
          {state
            ? state.bufferConfigured
              ? "Buffer configurado"
              : "Buffer no conectado"
            : "Consultando"}
        </span>
        <p>
          Mailing: {state?.provider || "Pendiente"} · Pulse Social:{" "}
          {state?.social?.enabled
            ? "Activo"
            : state?.social?.status || "Pendiente"}
          .
        </p>
        <a className="button" href="/admin?module=buffer">
          Abrir conexiones de marketing →
        </a>
      </article>
    </>
  );
}
function BufferChannels({ superAdmin }: { superAdmin: boolean }) {
  const [rows, setRows] = useState<any[]>([]),
    [organization, setOrganization] = useState(""),
    [message, setMessage] = useState(""),
    [status, setStatus] = useState<ConnectionState | null>(null),
    [key, setKey] = useState(""),
    [orgs, setOrgs] = useState<{ id: string; name: string }[]>([]),
    [selected, setSelected] = useState(""),
    [show, setShow] = useState(false),
    [busy, setBusy] = useState(false);
  async function load() {
    setMessage("Comprobando conexiones…");
    try {
      const state = await crm<ConnectionState>("connections");
      setStatus(state);
      if (!state.bufferConfigured) {
        setRows([]);
        setMessage(
          "Conecta la cuenta Buffer de Cervantes para consultar sus canales.",
        );
        return;
      }
      const result = await crm("buffer");
      setRows(result.channels);
      setOrganization(result.organization || "");
      setMessage(
        result.channels.length
          ? "Canales confirmados por Buffer."
          : "No hay canales conectados.",
      );
    } catch (error) {
      setMessage((error as Error).message);
      setRows([]);
    }
  }
  useEffect(() => {
    void load();
  }, []);
  async function verify() {
    setBusy(true);
    setMessage("");
    try {
      const result = await crm("buffer/verify", { apiKey: key });
      setOrgs(result.organizations);
      setSelected("");
      setMessage(
        "Selecciona la organización Cervantes de la cuenta verificada.",
      );
    } catch (error) {
      setMessage((error as Error).message);
    } finally {
      setBusy(false);
    }
  }
  async function connect() {
    setBusy(true);
    try {
      await crm("buffer/connect", { apiKey: key, organizationId: selected });
      setKey("");
      setOrgs([]);
      setShow(false);
      await load();
    } catch (error) {
      setMessage((error as Error).message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <article className="connection">
      <div className="page-heading">
        <div>
          <h3>CRM Mailing · Buffer</h3>
          <p>Canales reales y preparación de contenido del tenant Cervantes.</p>
        </div>
        {superAdmin && (
          <button onClick={() => setShow(!show)}>
            {status?.bufferConfigured ? "Cambiar conexión" : "Conectar Buffer"}
          </button>
        )}
      </div>
      <div className="legend">
        <span className="tag muted">
          {status?.social?.enabled
            ? "Pulse Social activo"
            : `Pulse Social · ${status?.social?.status || "pendiente"}`}
        </span>
        <span>{organization || "Organización por verificar"}</span>
      </div>
      {show && (
        <div className="buffer-connect">
          <label>
            Clave API de Buffer
            <input
              type="password"
              autoComplete="off"
              value={key}
              onChange={(event) => {
                setKey(event.target.value);
                setOrgs([]);
              }}
            />
          </label>
          <button disabled={busy || !key} onClick={verify}>
            Verificar organizaciones
          </button>
          {orgs.length > 0 && (
            <>
              <label>
                Organización Cervantes
                <select
                  value={selected}
                  onChange={(event) => setSelected(event.target.value)}
                >
                  <option value="">Selecciona la organización</option>
                  {orgs.map((org) => (
                    <option key={org.id} value={org.id}>
                      {org.name}
                    </option>
                  ))}
                </select>
              </label>
              <button
                className="green"
                disabled={busy || !selected}
                onClick={connect}
              >
                Guardar conexión
              </button>
            </>
          )}
        </div>
      )}
      <p role="status">{message}</p>
      <button onClick={load}>Actualizar canales</button>
      <div className="connection-grid">
        {rows.map((row) => (
          <article className="connection" key={row.id}>
            <h3>{row.name}</h3>
            <span className="tag muted">
              {row.service} · {row.paused ? "Cola en pausa" : "Canal conectado"}
            </span>
          </article>
        ))}
      </div>
    </article>
  );
}
function SocialDraft() {
  const [title, setTitle] = useState(""),
    [body, setBody] = useState(""),
    [key, setKey] = useState(""),
    [message, setMessage] = useState(""),
    [busy, setBusy] = useState(false);
  async function save() {
    setBusy(true);
    setMessage("");
    const id = key || crypto.randomUUID();
    setKey(id);
    try {
      await crm("social-draft", { clientKey: id, title, text: body });
      setMessage(
        "Borrador guardado en PulseCRM. Consulta el historial de publicaciones.",
      );
      setTitle("");
      setBody("");
      setKey("");
    } catch (error) {
      setMessage((error as Error).message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <article className="connection">
      <h3>Preparar borrador social</h3>
      <div className="event-fields">
        <label>
          Título
          <input
            value={title}
            maxLength={180}
            onChange={(event) => setTitle(event.target.value)}
          />
        </label>
        <label>
          Texto
          <textarea
            value={body}
            rows={4}
            onChange={(event) => setBody(event.target.value)}
          />
        </label>
        <button
          className="green"
          disabled={busy || !title.trim() || !body.trim()}
          onClick={save}
        >
          Guardar borrador CRM
        </button>
      </div>
      {message && <p role="status">{message}</p>}
    </article>
  );
}
function SocialPosts() {
  const [posts, setPosts] = useState<any[]>([]),
    [month, setMonth] = useState(""),
    [notice, setNotice] = useState("Consultando publicaciones…");
  async function load() {
    try {
      setPosts(await crm("social-posts"));
      setNotice("");
    } catch (error) {
      setNotice((error as Error).message);
    }
  }
  useEffect(() => {
    void load();
  }, []);
  return (
    <article className="connection">
      <div className="page-heading">
        <h3>Publicaciones · Pulse Social</h3>
        <button onClick={load}>Actualizar estados</button>
      </div>
      <label>
        Mes de publicación
        <input
          type="month"
          value={month}
          onChange={(event) => setMonth(event.target.value)}
        />
      </label>
      {notice && <p role="status">{notice}</p>}
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Fecha (México)</th>
              <th>Publicación</th>
              <th>Canal</th>
              <th>Estado confirmado</th>
            </tr>
          </thead>
          <tbody>
            {posts
              .filter(
                (row) =>
                  !month ||
                  mexicoLocal(row.scheduledAt || "").startsWith(month),
              )
              .map((row) => (
                <tr key={row.id}>
                  <td>
                    {mexicoLocal(row.scheduledAt || "").replace("T", " ") ||
                      "Sin programar"}
                  </td>
                  <td>
                    {row.title}
                    <p>{row.text}</p>
                  </td>
                  <td>
                    {row.deliveries.map((delivery: any, i: number) => (
                      <div key={i}>
                        {delivery.provider} · {delivery.channel}
                      </div>
                    ))}
                  </td>
                  <td>
                    {row.status}
                    {row.deliveries.map((delivery: any, i: number) => (
                      <div key={i}>
                        {delivery.state}
                        {delivery.remoteUrl && (
                          <a
                            href={delivery.remoteUrl}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {" "}
                            ↗
                          </a>
                        )}
                      </div>
                    ))}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </article>
  );
}
function MailchimpConnection({
  onConnected,
}: {
  onConnected: () => Promise<void>;
}) {
  const [open, setOpen] = useState(false),
    [busy, setBusy] = useState(false),
    [message, setMessage] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setBusy(true);
    setMessage("");
    try {
      const result = await crm(
        "mailchimp/connect",
        Object.fromEntries(new FormData(form)),
      );
      form.reset();
      await onConnected();
      setOpen(false);
      setMessage(`Audiencia verificada: ${result.audience}`);
    } catch (error) {
      setMessage((error as Error).message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <article className="connection">
      <div className="page-heading">
        <div>
          <h3>Proveedor de mailing</h3>
          <p>
            Verifica la audiencia de Cervantes antes de preparar campañas
            externas.
          </p>
        </div>
        <button onClick={() => setOpen(!open)}>Configurar Mailchimp</button>
      </div>
      {open && (
        <form className="event-fields" onSubmit={submit}>
          <label>
            Clave API
            <input name="apiKey" type="password" autoComplete="off" required />
          </label>
          <label>
            Identificador de audiencia
            <input name="audienceId" required />
          </label>
          <label>
            Remitente
            <input
              name="fromName"
              defaultValue="Cervantes Bienes Raíces"
              required
            />
          </label>
          <label>
            Correo de respuesta
            <input
              name="replyTo"
              type="email"
              defaultValue="info@cervantesbienesraices.com"
              required
            />
          </label>
          <button className="green" disabled={busy}>
            Verificar y conectar
          </button>
        </form>
      )}
      {message && <p role="status">{message}</p>}
    </article>
  );
}
type CampaignResult = {
  campaigns: Campaign[];
  revision: string;
  provider: string;
  connected: boolean;
};
function CampaignStudio({
  connected,
  calendar = false,
  superAdmin = false,
}: {
  connected: boolean;
  calendar?: boolean;
  superAdmin?: boolean;
}) {
  const [workspace, setWorkspace] = useState<CampaignResult>({
      campaigns: [],
      revision: "",
      provider: "NONE",
      connected: false,
    }),
    [campaign, setCampaign] = useState<Campaign>(() =>
      monthlyDraft(currentMonth()),
    ),
    [month, setMonth] = useState(currentMonth()),
    [message, setMessage] = useState(""),
    [dirty, setDirty] = useState(false),
    [busy, setBusy] = useState(false),
    [device, setDevice] = useState<"desktop" | "mobile">("desktop"),
    [documentMode, setDocumentMode] = useState(false),
    [calendarPosts, setCalendarPosts] = useState<CalendarPublication[]>([]),
    [workspaceReady, setWorkspaceReady] = useState(false);
  useEffect(() => {
    if (!connected) return;
    let active = true;
    if (calendar)
      crm<CalendarPublication[]>("social-posts")
        .then((rows) => active && setCalendarPosts(rows))
        .catch((error) => active && setMessage(error.message));
    crm<CampaignResult>("campaigns")
      .then((result) => {
        if (active) {
          setWorkspace(result);
          setWorkspaceReady(true);
          if (result.campaigns.length) {
            const id = new URLSearchParams(location.search).get("campaign");
            setCampaign(
              result.campaigns.find((row) => row.id === id) ||
                result.campaigns[0],
            );
          }
        }
      })
      .catch((error) => active && setMessage(error.message));
    return () => {
      active = false;
    };
  }, [connected, calendar]);
  function patch(patch: Partial<Campaign>) {
    setCampaign((old) => ({ ...old, ...patch }));
    setDirty(true);
  }
  function select(next: Campaign) {
    if (!dirty || confirm("¿Descartar los cambios sin guardar?")) {
      setCampaign(next);
      setDirty(false);
    }
  }
  function addEvent() {
    patch({
      events: [
        ...campaign.events,
        {
          id: crypto.randomUUID(),
          title: "",
          date: "",
          venue: "",
          category: "Open house",
          description: "",
          url: "",
          sourceLabel: "",
          imageUrl: "",
        },
      ],
    });
  }
  async function importProperty(id: string) {
    setMessage("Consultando anuncio EasyBroker…");
    try {
      const response = await fetch(`/api/property/${encodeURIComponent(id)}`);
      if (!response.ok)
        throw Error("El anuncio no está disponible en EasyBroker.");
      const result = await response.json();
      const row = result.property || result.data || result;
      if (
        row.public_id !== id ||
        row.publicly_visible === false ||
        [
          "not_published",
          "unpublished",
          "sold",
          "rented",
          "suspended",
        ].includes(
          String(row.publication_status || row.status || "").toLowerCase(),
        )
      )
        throw Error("El anuncio ya no está disponible para una campaña.");
      setCampaign((old) => ({
        ...old,
        events: [
          ...old.events,
          {
            id: crypto.randomUUID(),
            title: row.title || id,
            date: "",
            venue: typeof row.location === "string" ? row.location : "",
            category: "Lanzamiento",
            description: "",
            url: `https://www.cervantesbienesraices.com/property/${encodeURIComponent(id)}`,
            sourceLabel: `EasyBroker · ${id}`,
            imageUrl: row.title_image_thumb || row.title_image_full || "",
          },
        ],
      }));
      setDirty(true);
      setMessage("Referencia de EasyBroker añadida al borrador.");
    } catch (error) {
      setMessage((error as Error).message);
    }
  }
  useEffect(() => {
    const id = new URLSearchParams(location.search).get("property");
    if (id && !calendar && workspaceReady) void importProperty(id);
  }, [calendar, workspaceReady]);
  function eventPatch(id: string, patchData: Partial<EventDraft>) {
    patch({
      events: campaign.events.map((event) =>
        event.id === id ? { ...event, ...patchData } : event,
      ),
    });
  }
  async function save() {
    setBusy(true);
    setMessage("");
    try {
      const result = await crm<CampaignResult>("campaigns", {
        campaign,
        revision: workspace.revision,
      });
      setWorkspace(result);
      const saved = result.campaigns.find((row) => row.id === campaign.id);
      if (!saved) throw Error("El CRM no confirmó el borrador.");
      setCampaign(saved);
      setDirty(false);
      setMessage("Borrador guardado en PulseCRM.");
    } catch (error) {
      setMessage((error as Error).message);
    } finally {
      setBusy(false);
    }
  }
  function download() {
    const blob = new Blob([newsletterHtml(campaign)], {
      type: "text/html;charset=utf-8",
    });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = campaign.id + ".html";
    link.click();
    URL.revokeObjectURL(link.href);
  }
  return (
    <section className="mail-workspace">
      <div className="legend">
        <span className="tag muted">
          {workspace.connected
            ? `Proveedor configurado · ${workspace.provider}`
            : "Proveedor no conectado"}
        </span>
        <span>
          {connected
            ? "PulseCRM · campañas del tenant"
            : "Conecta PulseCRM para guardar los borradores"}
        </span>
      </div>
      {!calendar && superAdmin && (
        <MailchimpConnection
          onConnected={async () =>
            setWorkspace(await crm<CampaignResult>("campaigns"))
          }
        />
      )}
      {message && (
        <p role="status" className="message">
          {message}
        </p>
      )}
      {calendar ? (
        <MarketingCalendar
          campaigns={workspace.campaigns}
          posts={calendarPosts}
        />
      ) : (
        <>
          <div className="page-heading">
            <div>
              <h2>Studio newsletter · Cervantes</h2>
              <p>
                Campañas mensuales, catálogo de eventos y diseño del documento.
              </p>
            </div>
            <button onClick={() => setDocumentMode(true)}>
              Editor de documento
            </button>
          </div>
          <div className="campaign-tabs">
            {workspace.campaigns.map((row) => (
              <button
                key={row.id}
                onClick={() => select(row)}
                className={row.id === campaign.id ? "green" : ""}
              >
                {row.month}
              </button>
            ))}
            <label>
              Mes
              <input
                type="month"
                value={month}
                onChange={(event) => setMonth(event.target.value)}
              />
            </label>
            <button
              onClick={() =>
                select(
                  workspace.campaigns.find(
                    (row) => row.id === `month-${month}`,
                  ) || monthlyDraft(month),
                )
              }
            >
              Añadir mes
            </button>
          </div>
          <div className="mail-grid">
            <article className="connection">
              <label>
                Asunto
                <input
                  value={campaign.subject}
                  onChange={(event) => patch({ subject: event.target.value })}
                  maxLength={160}
                />
              </label>
              <label>
                Preheader
                <input
                  value={campaign.preheader}
                  onChange={(event) => patch({ preheader: event.target.value })}
                  maxLength={180}
                />
              </label>
              <label>
                Título
                <input
                  value={campaign.headline}
                  onChange={(event) => patch({ headline: event.target.value })}
                  maxLength={180}
                />
              </label>
              <label>
                Imagen principal (URL HTTPS)
                <input
                  value={campaign.heroImage}
                  onChange={(event) => patch({ heroImage: event.target.value })}
                />
              </label>
              <label>Contenido del documento</label>
              <button
                type="button"
                className="green"
                onClick={() => setDocumentMode(true)}
              >
                Abrir editor de documento
              </button>
              <p className="document-summary">
                {campaign.body
                  ? campaign.body.slice(0, 180)
                  : "Haz clic en el editor para redactar el contenido de la newsletter."}
              </p>
              <label>
                CTA
                <input
                  value={campaign.cta}
                  onChange={(event) => patch({ cta: event.target.value })}
                />
              </label>
              <label>
                Enlace CTA
                <input
                  value={campaign.ctaUrl}
                  onChange={(event) => patch({ ctaUrl: event.target.value })}
                />
              </label>
              <label>
                Estado editorial
                <select
                  value={campaign.status}
                  onChange={(event) => patch({ status: event.target.value })}
                >
                  <option value="DRAFT">Borrador</option>
                  <option value="READY">Listo para revisión</option>
                  <option value="APPROVED">Aprobado</option>
                </select>
              </label>
              <label>
                Fecha prevista de mailing (México)
                <input
                  type="datetime-local"
                  value={mexicoLocal(campaign.sendWindow || "")}
                  onChange={(event) => {
                    try {
                      patch({ sendWindow: event.target.value ? mexicoToUtc(event.target.value) : "" });
                    } catch {
                      setMessage("Fecha y hora no válidas.");
                    }
                  }}
                />
              </label>
              <div className="campaign-tabs">
                <button
                  className="green"
                  disabled={
                    !connected ||
                    busy ||
                    (!dirty &&
                      workspace.campaigns.some((row) => row.id === campaign.id))
                  }
                  onClick={save}
                >
                  Guardar borrador
                </button>
                <button onClick={download}>Descargar HTML</button>
              </div>
            </article>
            <article className="connection mail-preview">
              <div className="campaign-tabs">
                <button
                  onClick={() => setDevice("desktop")}
                  className={device === "desktop" ? "green" : ""}
                >
                  Escritorio
                </button>
                <button
                  onClick={() => setDevice("mobile")}
                  className={device === "mobile" ? "green" : ""}
                >
                  Móvil
                </button>
              </div>
              {documentMode ? (
                <div>
                  <button onClick={() => setDocumentMode(false)}>
                    Ver diseño email
                  </button>
                  <NewsletterDocument
                    key={campaign.id}
                    campaign={campaign}
                    onChange={patch}
                  />
                </div>
              ) : (
                <iframe
                  title="Vista previa de newsletter"
                  sandbox=""
                  srcDoc={newsletterHtml(campaign)}
                  style={{
                    width: device === "mobile" ? 390 : "100%",
                    maxWidth: "100%",
                    height: 660,
                    border: 0,
                  }}
                />
              )}
            </article>
          </div>
          <article className="connection">
            <div className="page-heading">
              <h2>Catálogo de eventos de la campaña</h2>
              <div className="campaign-tabs">
                <button onClick={addEvent}>Añadir evento</button>
                <button
                  onClick={() => {
                    const id = window.prompt(
                      "Identificador público de EasyBroker (EB-…)",
                    );
                    if (id) void importProperty(id.trim());
                  }}
                >
                  Vincular propiedad
                </button>
              </div>
            </div>
            {campaign.events.map((event) => (
              <div className="event-fields" key={event.id}>
                <label>
                  Evento
                  <input
                    value={event.title}
                    onChange={(e) =>
                      eventPatch(event.id, { title: e.target.value })
                    }
                  />
                </label>
                <label>
                  Fecha y hora (México)
                  <input
                    type="datetime-local"
                    value={mexicoLocal(event.date)}
                    onChange={(e) => {
                      try {
                        eventPatch(event.id, {
                          date: mexicoToUtc(e.target.value),
                        });
                      } catch {
                        setMessage("Fecha y hora no válidas.");
                      }
                    }}
                  />
                </label>
                <label>
                  Lugar
                  <input
                    value={event.venue}
                    onChange={(e) =>
                      eventPatch(event.id, { venue: e.target.value })
                    }
                  />
                </label>
                <label>
                  Categoría
                  <select
                    value={event.category}
                    onChange={(e) =>
                      eventPatch(event.id, { category: e.target.value })
                    }
                  >
                    {[
                      "Open house",
                      "Visita",
                      "Lanzamiento",
                      "Promoción",
                      "Salón inmobiliario",
                      "Otro",
                    ].map((category) => (
                      <option key={category}>{category}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Descripción
                  <textarea
                    value={event.description}
                    onChange={(e) =>
                      eventPatch(event.id, { description: e.target.value })
                    }
                  />
                </label>
                <label>
                  Ficha EasyBroker o enlace HTTPS
                  <input
                    value={event.url}
                    onChange={(e) =>
                      eventPatch(event.id, {
                        url: e.target.value,
                        sourceLabel: "Cervantes Bienes Raíces",
                      })
                    }
                  />
                </label>
                <label>
                  Imagen HTTPS
                  <input
                    value={event.imageUrl}
                    onChange={(e) =>
                      eventPatch(event.id, { imageUrl: e.target.value })
                    }
                  />
                </label>
              </div>
            ))}
          </article>
        </>
      )}
    </section>
  );
}
export default function CrmModules({
  module,
  superAdmin = false,
}: {
  module: number;
  superAdmin?: boolean;
}) {
  const [connection, setConnection] = useState<{
    name: string;
    tenantName: string;
    delegated: boolean;
  } | null>(null);
  const [status, setStatus] = useState<{
    configured: boolean;
    delegated: boolean;
    connectorConfigured: boolean;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const check = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const configuration = await crm("status");
      setStatus(configuration);
      setConnection(await crm("session"));
    } catch (error) {
      setConnection(null);
      setError((error as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    void check();
  }, [check]);
  const connected = Boolean(connection);
  if (loading)
    return (
      <div className="connection" role="status">
        Conectando con el espacio Cervantes en PulseCRM…
      </div>
    );
  return (
    <>
      {connection ? (
        <div className="legend">
          <span className="approved">
            ● PulseCRM · {connection.tenantName || "Cervantes Bienes Raíces"}
          </span>
          <span>
            {connection.delegated
              ? "Acceso integrado Full Admin"
              : connection.name}
          </span>
          {!connection.delegated && (
            <button
              onClick={async () => {
                await crm("disconnect", {});
                await check();
              }}
            >
              Desconectar
            </button>
          )}
        </div>
      ) : status?.delegated ? (
        <article className="connection">
          <h3>Conexión CRM de Cervantes</h3>
          <p role="alert">
            {error || "El conector del tenant requiere atención."}
          </p>
          <button onClick={check}>Volver a comprobar</button>
        </article>
      ) : (
        <Connect onConnected={check} />
      )}
      <div className="crm-module">
        {!connected ? null : module === 6 ? (
          <CampaignStudio connected={connected} superAdmin={superAdmin} />
        ) : module === 8 ? (
          <>
            <CampaignStudio connected={connected} calendar />
            <SocialPosts />
          </>
        ) : module === 3 ? (
          <Prospects />
        ) : module === 5 ? (
          <Mindmap />
        ) : module === 7 ? (
          <>
            <BufferChannels superAdmin={superAdmin} />
            <SocialDraft />
            <SocialPosts />
          </>
        ) : null}
      </div>
    </>
  );
}
