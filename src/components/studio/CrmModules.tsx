import { useCallback, useEffect, useState, type FormEvent } from "react";
import Workspace from "./mindmap/Workspace";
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
function Prospects() {
  const [rows, setRows] = useState<any[]>([]),
    [search, setSearch] = useState(""),
    [message, setMessage] = useState("Cargando…");
  useEffect(() => {
    crm("clients")
      .then((result) => {
        setRows(result);
        setMessage("");
      })
      .catch((error) => setMessage(error.message));
  }, []);
  return (
    <article className="connection">
      <label>
        Buscar prospectos
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Nombre, correo o fuente"
        />
      </label>
      {message && <p role="status">{message}</p>}
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Contacto</th>
              <th>Origen</th>
              <th>Estado</th>
              <th>Responsable</th>
              <th>Fecha</th>
            </tr>
          </thead>
          <tbody>
            {rows
              .filter((row) =>
                [row.name, row.email, row.source]
                  .join(" ")
                  .toLowerCase()
                  .includes(search.toLowerCase()),
              )
              .map((row) => (
                <tr key={row.id}>
                  <td>
                    <a
                      href={`https://crm.o7digitalgroup.com/clients/${encodeURIComponent(row.id)}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {row.name || "Prospecto"}
                    </a>
                  </td>
                  <td>
                    {row.email}
                    <br />
                    {row.phone}
                  </td>
                  <td>{row.source || "—"}</td>
                  <td>{row.status || "—"}</td>
                  <td>{row.owner || "—"}</td>
                  <td>
                    {row.createdAt
                      ? new Date(row.createdAt).toLocaleDateString("es-MX")
                      : ""}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
      {!message && !rows.length && <p>No hay prospectos disponibles.</p>}
    </article>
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
function BufferChannels() {
  const [rows, setRows] = useState<any[]>([]),
    [organization, setOrganization] = useState(""),
    [message, setMessage] = useState("");
  async function load() {
    setMessage("Comprobando canales…");
    try {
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
  return (
    <article className="connection">
      <h3>Estado de conexiones {organization}</h3>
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
      <p>
        Los borradores y las fechas se consultan en Calendario. La programación
        requiere la autorización del módulo Pulse Social.
      </p>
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
type CampaignResult = {
  campaigns: Campaign[];
  revision: string;
  provider: string;
  connected: boolean;
};
function CampaignStudio({
  connected,
  calendar = false,
}: {
  connected: boolean;
  calendar?: boolean;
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
    [filter, setFilter] = useState("");
  useEffect(() => {
    if (!connected) return;
    let active = true;
    crm<CampaignResult>("campaigns")
      .then((result) => {
        if (active) {
          setWorkspace(result);
          if (result.campaigns.length) setCampaign(result.campaigns[0]);
        }
      })
      .catch((error) => active && setMessage(error.message));
    return () => {
      active = false;
    };
  }, [connected]);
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
    if (id && !calendar) void importProperty(id);
  }, [calendar]);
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
  const events = (calendar ? workspace.campaigns : [campaign])
    .flatMap((row) =>
      row.events.map((event) => ({ ...event, campaign: row.id })),
    )
    .filter((row) => !filter || mexicoLocal(row.date).startsWith(filter))
    .sort((a, b) => a.date.localeCompare(b.date));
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
      {message && (
        <p role="status" className="message">
          {message}
        </p>
      )}
      {calendar ? (
        <article className="connection">
          <h3>Próximos eventos · Ciudad de México</h3>
          <label>
            Filtrar mes
            <input
              type="month"
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
            />
          </label>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Fecha local</th>
                  <th>Evento</th>
                  <th>Lugar</th>
                  <th>Campaña</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {events.map((event) => (
                  <tr key={event.id}>
                    <td>
                      {mexicoLocal(event.date).replace("T", " ") || event.date}
                    </td>
                    <td>{event.title}</td>
                    <td>{event.venue}</td>
                    <td>{event.campaign}</td>
                    <td>Borrador editorial</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {!events.length && <p>No hay eventos guardados.</p>}
          <a href="/admin?module=mailing">Editar eventos desde Mailing →</a>
        </article>
      ) : (
        <>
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
              <label>
                Contenido
                <textarea
                  rows={8}
                  value={campaign.body}
                  onChange={(event) => patch({ body: event.target.value })}
                />
              </label>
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
              <div className="campaign-tabs">
                <button
                  className="green"
                  disabled={!connected || busy || !dirty}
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
export default function CrmModules({ module }: { module: number }) {
  const [connected, setConnected] = useState(false),
    [name, setName] = useState("");
  const check = () =>
    crm("session")
      .then((result) => {
        setConnected(true);
        setName(result.name);
      })
      .catch(() => setConnected(false));
  useEffect(() => {
    void check();
  }, []);
  return (
    <>
      {connected ? (
        <div className="legend">
          <span className="approved">● PulseCRM · {name}</span>
          <button
            onClick={async () => {
              await crm("disconnect", {});
              setConnected(false);
            }}
          >
            Desconectar
          </button>
        </div>
      ) : (
        <Connect onConnected={check} />
      )}
      <div className="crm-module">
        {module === 6 ? (
          <CampaignStudio connected={connected} />
        ) : module === 8 ? (
          <>
            <CampaignStudio connected={connected} calendar />
            {connected && <SocialPosts />}
          </>
        ) : !connected ? null : module === 3 ? (
          <Prospects />
        ) : module === 5 ? (
          <Mindmap />
        ) : module === 7 ? (
          <>
            <BufferChannels />
            <SocialPosts />
          </>
        ) : null}
      </div>
    </>
  );
}
