import { useCallback, useEffect, useMemo, useState } from "react";
import "./olivia.css";

type OliviaMessage = {
  id: string;
  role: string;
  content: string;
  createdAt: string;
  metadata?: Record<string, any>;
};
type Conversation = {
  id: string;
  visitor_name?: string;
  email?: string;
  phone?: string;
  status: "ai" | "manual" | "solved";
  source: string;
  language: string;
  assigned_operator_id?: string;
  created_at: string;
  updated_at: string;
  last_message?: string;
  last_role?: string;
  last_message_at?: string;
  message_count?: number;
  metadata?: Record<string, any>;
  messages?: OliviaMessage[];
};
type Profile = {
  clientCode: string;
  clientName: string;
  siteUrl: string;
  roleLabel: Record<string, string>;
  knowledge: string;
  dashboardFields: string[];
  channels: {
    website: boolean;
    gmail: boolean;
    gmailEmail?: string;
    whatsapp: boolean;
    facebook: boolean;
    instagram: boolean;
    copilot: boolean;
  };
};
type Analysis = {
  summary?: string;
  intent?: string;
  urgency?: string;
  sentiment?: string;
  suggestedReply?: string;
  missingInformation?: string[];
};
const statuses = {
  ai: "Olivia IA",
  manual: "Atención humana",
  solved: "Resuelta",
};
const channelName = (s: string) =>
  ({
    website: "Chat web",
    whatsapp: "WhatsApp",
    facebook: "Messenger",
    instagram: "Instagram",
    gmail: "Correo",
  })[s] || s;
const dateTime = (s?: string) =>
  s && !Number.isNaN(Date.parse(s))
    ? new Intl.DateTimeFormat("es-MX", {
        timeZone: "America/Mexico_City",
        dateStyle: "short",
        timeStyle: "short",
      }).format(new Date(s))
    : "";
const visitor = (row: Conversation) =>
  row.visitor_name || row.email || "Visitante";
const messagesOf = (row?: Conversation | null) => row?.messages || [];
const fields: Record<string, string> = {
  intent: "Intención",
  language: "Idioma",
  source: "Canal",
  page: "Página",
  area: "Zona",
  propertyType: "Tipo de inmueble",
  transactionType: "Operación",
  budget: "Presupuesto",
  leadStatus: "Estado del prospecto",
  need: "Necesidad",
};
async function olivia<T = any>(path: string, input?: unknown): Promise<T> {
  const response = await fetch(`/api/studio/olivia/${path}`, {
    cache: "no-store",
    ...(input === undefined
      ? {}
      : {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(input),
        }),
  });
  const result = await response.json();
  if (!response.ok)
    throw new Error(result.error || "No se pudo conectar Olivia.");
  return result;
}
export function OliviaConnection({ onOpen }: { onOpen: () => void }) {
  const [text, setText] = useState("Comprobando conexión…"),
    [connected, setConnected] = useState(false);
  useEffect(() => {
    olivia<Profile>("profile")
      .then((profile) => {
        setConnected(true);
        setText(profile.clientName);
      })
      .catch((error) => setText(error.message));
  }, []);
  return (
    <article className="connection">
      <h3>Olivia IA</h3>
      <span className={connected ? "approved" : "tag muted"}>
        {connected ? `● Conectada · ${text}` : text}
      </span>
      <p>Conversaciones y atención humana desde Full Admin.</p>
      <button onClick={onOpen}>Abrir Inbox Olivia</button>
    </article>
  );
}
export default function OliviaWorkspace() {
  const [tab, setTab] = useState<"inbox" | "admin">("inbox"),
    [rows, setRows] = useState<Conversation[]>([]),
    [profile, setProfile] = useState<Profile | null>(null),
    [selectedId, setSelectedId] = useState(""),
    [detail, setDetail] = useState<Conversation | null>(null),
    [filter, setFilter] = useState("all"),
    [search, setSearch] = useState(""),
    [channel, setChannel] = useState("all"),
    [from, setFrom] = useState(""),
    [to, setTo] = useState(""),
    [loading, setLoading] = useState(true),
    [notice, setNotice] = useState(""),
    [busy, setBusy] = useState(false),
    [draft, setDraft] = useState(""),
    [analysis, setAnalysis] = useState<Analysis | null>(null),
    [seen, setSeen] = useState<Record<string, string>>({}),
    [lead, setLead] = useState<{ id: string; existing: boolean } | null>(null);
  useEffect(() => {
    try {
      setSeen(
        JSON.parse(localStorage.getItem("cervantes-olivia-read") || "{}"),
      );
    } catch {}
  }, []);
  const load = useCallback(async () => {
    const data = await olivia<{ conversations: Conversation[] }>(
      "conversations",
    );
    setRows(data.conversations);
    setSelectedId((current) =>
      current && data.conversations.some((row) => row.id === current)
        ? current
        : data.conversations[0]?.id || "",
    );
  }, []);
  useEffect(() => {
    let active = true;
    Promise.all([
      load(),
      olivia<Profile>("profile").then((result) => {
        if (active) setProfile(result);
      }),
    ])
      .catch((error) => {
        if (active) setNotice(error.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    const timer = setInterval(() => load().catch(() => {}), 15000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [load]);
  const loadDetail = useCallback(async (id: string) => {
    const result = await olivia<{ conversation: Conversation }>(
      `conversation/${id}`,
    );
    setDetail((current) =>
      current?.id && current.id !== id ? current : result.conversation,
    );
    return result.conversation;
  }, []);
  useEffect(() => {
    setDetail(null);
    setDraft("");
    setAnalysis(null);
    setLead(null);
    if (!selectedId) return;
    let active = true;
    async function refresh() {
      try {
        const result = await olivia<{ conversation: Conversation }>(
          `conversation/${selectedId}`,
        );
        if (!active) return;
        setDetail(result.conversation);
        const last =
          messagesOf(result.conversation).at(-1)?.createdAt ||
          result.conversation.updated_at;
        setSeen((old) => {
          if (old[selectedId] === last) return old;
          const next = { ...old, [selectedId]: last };
          localStorage.setItem("cervantes-olivia-read", JSON.stringify(next));
          return next;
        });
      } catch (error) {
        if (active) setNotice((error as Error).message);
      }
    }
    void refresh();
    const timer = setInterval(refresh, 9000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [selectedId]);
  const unread = (row: Conversation) =>
    row.last_role === "visitor" &&
    (!seen[row.id] ||
      Date.parse(row.last_message_at || row.updated_at) >
        Date.parse(seen[row.id]));
  const filtered = useMemo(
    () =>
      rows.filter((row) => {
        const hay = [
          visitor(row),
          row.email,
          row.phone,
          row.last_message,
          row.metadata?.need,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        const day = new Intl.DateTimeFormat("sv-SE", {
          timeZone: "America/Mexico_City",
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
        }).format(new Date(row.updated_at));
        return (
          (filter === "all" ||
            (filter === "unread" ? unread(row) : row.status === filter)) &&
          (channel === "all" || row.source === channel) &&
          (!search || hay.includes(search.toLowerCase())) &&
          (!from || day >= from) &&
          (!to || day <= to)
        );
      }),
    [rows, filter, channel, search, from, to, seen],
  );
  const selected = detail?.id === selectedId ? detail : null;
  const selectedSummary = rows.find((row) => row.id === selectedId);
  async function action(path: string, input: Record<string, unknown>) {
    if (!selectedId) return;
    setBusy(true);
    setNotice("");
    try {
      const result = await olivia(path, { id: selectedId, ...input });
      if (path === "analyze") {
        setAnalysis(result.analysis);
        return;
      }
      if (path === "lead") {
        setLead(result);
        setNotice(
          result.existing
            ? "El contacto ya existe en el CRM Cervantes."
            : "Prospecto guardado en PulseCRM.",
        );
        return;
      }
      if (path === "reply") {
        setDraft("");
        const delivery = result.message?.metadata?.delivery;
        setNotice(
          delivery?.ok === false
            ? "Mensaje guardado. El canal externo no confirmó la entrega."
            : "Respuesta guardada en Olivia.",
        );
      }
      await Promise.all([load(), loadDetail(selectedId)]);
    } catch (error) {
      setNotice((error as Error).message);
    } finally {
      setBusy(false);
    }
  }
  if (loading)
    return (
      <article className="connection" role="status">
        Conectando con Olivia IA de Cervantes…
      </article>
    );
  if (!profile)
    return (
      <article className="connection">
        <h3>Olivia IA · Cervantes</h3>
        <p role="alert">
          {notice || "No se pudo consultar la configuración Olivia."}
        </p>
        <button
          onClick={() => {
            setLoading(true);
            Promise.all([load(), olivia<Profile>("profile").then(setProfile)])
              .catch((e) => setNotice(e.message))
              .finally(() => setLoading(false));
          }}
        >
          Reintentar
        </button>
      </article>
    );
  return (
    <section className="olivia-studio">
      <div className="olivia-header">
        <div>
          <span className="approved">● Olivia IA · {profile.clientName}</span>
          <p>Inbox, atención humana y administración del asistente.</p>
        </div>
        <div className="segmented">
          <button
            className={tab === "inbox" ? "active" : ""}
            onClick={() => setTab("inbox")}
          >
            Inbox Olivia
          </button>
          <button
            className={tab === "admin" ? "active" : ""}
            onClick={() => setTab("admin")}
          >
            Admin IA
          </button>
        </div>
        <button
          onClick={() => load().catch((error) => setNotice(error.message))}
        >
          Actualizar
        </button>
      </div>
      {notice && (
        <p role="status" className="message">
          {notice}
        </p>
      )}
      <div className="olivia-metrics">
        {[
          ["Conversaciones", rows.length],
          ["Olivia IA", rows.filter((r) => r.status === "ai").length],
          ["Atención humana", rows.filter((r) => r.status === "manual").length],
          ["Resueltas", rows.filter((r) => r.status === "solved").length],
        ].map(([label, value]) => (
          <article key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
          </article>
        ))}
      </div>
      {tab === "admin" ? (
        <div className="olivia-admin">
          <article className="connection">
            <h2>Perfil del asistente</h2>
            <dl>
              <dt>Sitio</dt>
              <dd>{profile.siteUrl}</dd>
              <dt>Identificador</dt>
              <dd>{profile.clientCode}</dd>
              <dt>Identidad</dt>
              <dd>{profile.roleLabel.es}</dd>
              <dt>Idiomas configurados</dt>
              <dd>
                {Object.keys(profile.roleLabel)
                  .map((s) => s.toUpperCase())
                  .join(" · ")}
              </dd>
            </dl>
            <h3>Instrucciones actuales de Olivia</h3>
            <div className="olivia-knowledge">{profile.knowledge.trim()}</div>
            <h3>Datos de seguimiento</h3>
            <div className="olivia-field-tags">
              {profile.dashboardFields.map((field) => (
                <span className="tag muted" key={field}>
                  {fields[field] || field}
                </span>
              ))}
            </div>
          </article>
          <article className="connection">
            <h2>Canales del cliente</h2>
            {(
              [
                ["website", "Chat web Cervantes"],
                ["gmail", "Correo electrónico"],
                ["whatsapp", "WhatsApp"],
                ["facebook", "Messenger"],
                ["instagram", "Instagram"],
                ["copilot", "Copiloto IA"],
              ] as const
            ).map(([key, label]) => (
              <div className="olivia-channel" key={key}>
                <span>
                  {label}
                  {key === "gmail" && profile.channels.gmailEmail
                    ? ` · ${profile.channels.gmailEmail}`
                    : ""}
                </span>
                <span
                  className={profile.channels[key] ? "approved" : "tag muted"}
                >
                  {profile.channels[key] ? "Conectado" : "Sin conexión"}
                </span>
              </div>
            ))}
            <h3>Atención de conversaciones</h3>
            <p>
              El control de Olivia se gestiona por conversación. Selecciona una
              conversación para tomar el control, devolverla a Olivia o
              resolverla.
            </p>
            <button className="green" onClick={() => setTab("inbox")}>
              Gestionar conversaciones
            </button>
          </article>
        </div>
      ) : (
        <div className="olivia-inbox">
          <aside className="olivia-list">
            <div className="olivia-list-header">
              <h2>Bandeja de entrada</h2>
              <input
                aria-label="Buscar conversaciones"
                placeholder="Buscar nombre, correo o mensaje"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <div className="olivia-filters">
                <select
                  aria-label="Estado"
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                >
                  <option value="all">Todas</option>
                  <option value="unread">
                    No leídas ({rows.filter(unread).length})
                  </option>
                  {Object.entries(statuses).map(([key, value]) => (
                    <option key={key} value={key}>
                      {value}
                    </option>
                  ))}
                </select>
                <select
                  aria-label="Canal"
                  value={channel}
                  onChange={(e) => setChannel(e.target.value)}
                >
                  <option value="all">Todos los canales</option>
                  {Array.from(new Set(rows.map((row) => row.source))).map(
                    (source) => (
                      <option key={source} value={source}>
                        {channelName(source)}
                      </option>
                    ),
                  )}
                </select>
              </div>
              <details>
                <summary>Filtrar por fecha</summary>
                <label>
                  Desde
                  <input
                    type="date"
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                  />
                </label>
                <label>
                  Hasta
                  <input
                    type="date"
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                  />
                </label>
              </details>
            </div>
            <div className="olivia-conversation-list">
              {filtered.map((row) => (
                <button
                  className={`olivia-conversation ${selectedId === row.id ? "current" : ""}`}
                  key={row.id}
                  onClick={() => setSelectedId(row.id)}
                >
                  <div className="olivia-avatar">
                    {visitor(row).slice(0, 1).toUpperCase()}
                  </div>
                  <div className="olivia-conversation-text">
                    <strong>
                      {visitor(row)}{" "}
                      {unread(row) && (
                        <span className="olivia-unread" aria-label="No leído" />
                      )}
                    </strong>
                    <span>{row.last_message || "Conversación"}</span>
                    <small>
                      {channelName(row.source)} · {statuses[row.status]}
                    </small>
                  </div>
                  <time>{dateTime(row.updated_at)}</time>
                </button>
              ))}
              {!filtered.length && (
                <p className="olivia-empty">
                  No hay conversaciones para estos filtros.
                </p>
              )}
            </div>
          </aside>
          <section className="olivia-chat-panel">
            {selected ? (
              <>
                <header className="olivia-chat-header">
                  <div>
                    <h2>{visitor(selected)}</h2>
                    <span>
                      {channelName(selected.source)} ·{" "}
                      {statuses[selected.status]}
                    </span>
                  </div>
                  <div className="olivia-actions">
                    <button
                      disabled={busy || selected.status === "manual"}
                      onClick={() => action("status", { status: "manual" })}
                    >
                      Tomar control
                    </button>
                    <button
                      disabled={busy || selected.status === "ai"}
                      onClick={() => action("status", { status: "ai" })}
                    >
                      Devolver a Olivia
                    </button>
                    <button
                      disabled={busy || selected.status === "solved"}
                      onClick={() => action("status", { status: "solved" })}
                    >
                      Resolver
                    </button>
                  </div>
                </header>
                <div className="olivia-messages">
                  {messagesOf(selected).map((message) => (
                    <article
                      key={message.id}
                      className={`olivia-bubble ${message.role}`}
                    >
                      <header>
                        <strong>
                          {message.role === "visitor"
                            ? visitor(selected)
                            : message.role === "ai"
                              ? "Olivia IA"
                              : message.role === "operator"
                                ? message.metadata?.operatorName || "Asesor"
                                : "Sistema"}
                        </strong>
                        <time>{dateTime(message.createdAt)}</time>
                      </header>
                      <div>
                        {message.metadata?.operatorDisplayContent ||
                          message.content}
                      </div>
                      {message.metadata?.operatorDisplayContent &&
                        message.metadata.operatorDisplayContent !==
                          message.content && (
                          <details>
                            <summary>Ver original</summary>
                            {message.content}
                          </details>
                        )}
                      {message.metadata?.attachment?.name && (
                        <small>
                          Adjunto: {message.metadata.attachment.name}
                        </small>
                      )}
                      {message.metadata?.delivery?.ok === false && (
                        <small>Entrega externa sin confirmar</small>
                      )}
                    </article>
                  ))}
                  {!messagesOf(selected).length && (
                    <p className="olivia-empty">
                      La conversación todavía no tiene mensajes.
                    </p>
                  )}
                </div>
                <form
                  className="olivia-compose"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (draft.trim() && selected.status === "manual")
                      void action("reply", { content: draft });
                  }}
                >
                  <label htmlFor="olivia-reply">Responder al visitante</label>
                  <textarea
                    id="olivia-reply"
                    placeholder={
                      selected.status === "manual"
                        ? "Escribe tu respuesta…"
                        : "Toma el control para responder"
                    }
                    value={draft}
                    disabled={selected.status !== "manual" || busy}
                    onChange={(e) => setDraft(e.target.value)}
                    rows={3}
                    maxLength={12000}
                  />
                  <button
                    className="green"
                    disabled={
                      busy || selected.status !== "manual" || !draft.trim()
                    }
                  >
                    Enviar respuesta
                  </button>
                </form>
              </>
            ) : (
              <div className="olivia-empty">
                {selectedSummary
                  ? "Cargando historial…"
                  : "Selecciona una conversación para ver su historial."}
              </div>
            )}
          </section>
          <aside className="olivia-contact">
            <h2>Ficha de conversación</h2>
            {selected ? (
              <>
                <dl>
                  <dt>Nombre</dt>
                  <dd>{visitor(selected)}</dd>
                  <dt>Email</dt>
                  <dd>{selected.email || "—"}</dd>
                  <dt>Teléfono</dt>
                  <dd>{selected.phone || "—"}</dd>
                  <dt>Idioma</dt>
                  <dd>{selected.language || "—"}</dd>
                  <dt>Fecha de inicio</dt>
                  <dd>{dateTime(selected.created_at)}</dd>
                  <dt>Estado</dt>
                  <dd>{statuses[selected.status]}</dd>
                  <dt>Asignación</dt>
                  <dd>
                    {selected.assigned_operator_id
                      ? "Asesor asignado"
                      : "Olivia IA"}
                  </dd>
                  {[...new Set([...profile.dashboardFields, "need"])]
                    .filter(
                      (field) =>
                        selected.metadata?.[field] !== undefined &&
                        selected.metadata[field] !== "",
                    )
                    .map((field) => (
                      <div className="olivia-contact-field" key={field}>
                        <dt>{fields[field] || field}</dt>
                        <dd>
                          {typeof selected.metadata?.[field] === "object"
                            ? JSON.stringify(selected.metadata?.[field])
                            : String(selected.metadata?.[field])}
                        </dd>
                      </div>
                    ))}
                </dl>
                <section>
                  <h3>Prospecto CRM</h3>
                  {(selected.metadata?.type === "lead" ||
                    selected.metadata?.consent === true) &&
                  selected.email &&
                  selected.visitor_name ? (
                    <button
                      className="green"
                      disabled={busy || Boolean(lead)}
                      onClick={() => action("lead", {})}
                    >
                      {lead ? "Contacto vinculado" : "Registrar prospecto CRM"}
                    </button>
                  ) : (
                    <p>
                      Disponible cuando el visitante envía sus datos de
                      seguimiento.
                    </p>
                  )}
                  {lead && <a href="/admin?module=crm">Ver CRM Cervantes →</a>}
                </section>
                <section>
                  <h3>Copiloto Olivia</h3>
                  <button
                    disabled={busy || !profile.channels.copilot}
                    onClick={() => action("analyze", {})}
                  >
                    Analizar conversación
                  </button>
                  {!profile.channels.copilot && (
                    <p>Proveedor de análisis pendiente de configuración.</p>
                  )}
                  {analysis && (
                    <div className="olivia-analysis">
                      <p>{analysis.summary}</p>
                      {analysis.intent && (
                        <p>
                          <b>Intención</b> {analysis.intent}
                        </p>
                      )}
                      {analysis.urgency && (
                        <p>
                          <b>Urgencia</b> {analysis.urgency}
                        </p>
                      )}
                      {analysis.suggestedReply && (
                        <button
                          onClick={() =>
                            setDraft(analysis.suggestedReply || "")
                          }
                        >
                          Usar respuesta sugerida
                        </button>
                      )}
                    </div>
                  )}
                </section>
              </>
            ) : (
              <p>Selecciona una conversación.</p>
            )}
          </aside>
        </div>
      )}
    </section>
  );
}
