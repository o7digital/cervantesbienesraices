import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  pages,
  seoFields,
  type Content,
  type FieldKind,
  type Revision,
} from "@/lib/studio/model";
import "./studio.css";
import CrmModules, { CrmConnectionsPanel } from "./CrmModules";
import OliviaWorkspace, { OliviaConnection } from "./OliviaWorkspace";
import UsersAdmin from "./UsersAdmin";
import { readAccessFile } from "@/lib/studio/accessFile";

async function api(path: string, body?: unknown) {
  const response = await fetch(
    `/api/studio/${path}`,
    body === undefined
      ? { cache: "no-store" }
      : {
          method: "POST",
          headers:
            body instanceof FormData
              ? {}
              : { "Content-Type": "application/json" },
          body: body instanceof FormData ? body : JSON.stringify(body),
        },
  );
  const data = await response.json();
  if (!response.ok)
    throw Error(data.error || "No se pudo completar la operación.");
  return data;
}
const devices = { desktop: 1440, tablet: 820, mobile: 390 };
const moduleLabels = [
  "Resumen",
  "Full Admin · Editar sitio",
  "Propiedades",
  "CRM · Prospectos y oportunidades",
  "Olivia IA",
  "Mapa mental · Temas",
  "Mailing",
  "Redes sociales · Buffer",
  "Calendario · Eventos y posts",
  "Configuración",
  "Usuarios y accesos",
];
type Selected = {
  key: string;
  kind: FieldKind;
  label: string;
  value: string;
  node?: HTMLElement;
  link?: string;
  alt?: string;
  poster?: string;
};
const initialRevision = { version: 0, draft: {}, published: {} };
const frameCSS = `html{scroll-behavior:auto!important}.hero-slider-one .item{animation:none!important}.hero-slider-one .item:first-child{opacity:1!important}.hero-slider-one .item:not(:first-child){opacity:0!important;pointer-events:none!important}.hero-slider-one .hero-img{pointer-events:auto}.hero-banner-eight .container{z-index:2}.wow,.fadeInUp,.fadeInLeft,.fadeInRight{visibility:visible!important;opacity:1!important;transform:none!important;animation:none!important}body [data-cms-key]{cursor:pointer;outline:2px dashed #2684d8!important;outline-offset:3px}body [data-cms-kind=seo]{outline-color:#dc3545!important}body [data-cms-key]:hover{outline-style:solid!important}body [data-cms-selected]{outline:3px solid #2684d8!important}body [data-cms-kind=seo][data-cms-selected]{outline-color:#dc3545!important}body [data-cms-key]::selection{background:#dbeafe;color:#142d50}body[data-preview-mode] [data-cms-key]{outline:none!important;cursor:default}a,button{cursor:default} .studio-request-link{display:none!important}`;
function valueOfNode(node: HTMLElement) {
  return (
    node.dataset.cmsSrc || node.getAttribute("src") || node.textContent || ""
  );
}

function Auth({ configured }: { configured: boolean }) {
  const [request, setRequest] = useState(false),
    [busy, setBusy] = useState(false),
    [ready, setReady] = useState(false),
    [showPassword, setShowPassword] = useState(false),
    [message, setMessage] = useState("");
  const accessFile = useRef<HTMLInputElement>(null);
  useEffect(() => setReady(true), []);
  async function complete(body: unknown, requesting: boolean) {
    setBusy(true);
    setMessage("");
    try {
      await api(requesting ? "request" : "login", body);
      if (requesting)
        setMessage(
          "Solicitud registrada. El administrador revisará tu acceso.",
        );
      else location.reload();
    } catch (error) {
      setMessage((error as Error).message);
    } finally {
      setBusy(false);
    }
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready || busy || !configured) return;
    const body = Object.fromEntries(new FormData(event.currentTarget));
    await complete(body, request);
  }
  async function loginFromFile(file?: File) {
    if (!file || busy || !ready || !configured) return;
    try {
      if (file.size > 32768)
        throw new Error("Selecciona un archivo de acceso de texto válido.");
      const credentials = readAccessFile(await file.text());
      await complete(credentials, false);
    } catch (error) {
      setMessage((error as Error).message);
    } finally {
      if (accessFile.current) accessFile.current.value = "";
    }
  }
  return (
    <main className="auth-wrap">
      <div className="auth-panel">
        <div className="studio-brand">
          <img
            className="studio-logo"
            src="/images/logo.png"
            alt="Cervantes Bienes Raíces"
          />
        </div>
        <h1>{request ? "Solicitar acceso" : "Acceso Full Admin"}</h1>
        <p>
          {request
            ? "Envía tu solicitud para que un administrador autorice tu cuenta."
            : "Ingresa con tu cuenta autorizada."}
        </p>
        {!configured && (
          <p className="message">El CMS está pendiente de configuración.</p>
        )}
        <form method="post" onSubmit={submit}>
          {request && (
            <label>
              Nombre
              <input name="name" required maxLength={120} autoComplete="name" />
            </label>
          )}
          <label>
            Correo electrónico
            <input
              type="email"
              name="email"
              required
              autoComplete={request ? "email" : "username"}
              autoCapitalize="none"
              spellCheck={false}
            />
          </label>
          {!request && (
            <div className="auth-password">
              <label htmlFor="studio-password">Contraseña</label>
              <div className="auth-password-row">
                <input
                  id="studio-password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  required
                  autoComplete="current-password"
                  autoCapitalize="none"
                  spellCheck={false}
                />
                <button
                  type="button"
                  aria-pressed={showPassword}
                  disabled={!ready}
                  onClick={() => setShowPassword((value) => !value)}
                >
                  {showPassword ? "Ocultar" : "Mostrar"}
                </button>
              </div>
            </div>
          )}
          <button
            type="submit"
            className="green"
            disabled={!ready || busy || !configured}
          >
            {!ready
              ? "Cargando…"
              : busy
                ? "Procesando…"
                : request
                  ? "Enviar solicitud"
                  : "Iniciar sesión"}
          </button>
        </form>
        {!request && (
          <div className="auth-file-access">
            <input
              ref={accessFile}
              hidden
              type="file"
              accept=".txt,text/plain"
              aria-label="Archivo de acceso"
              onChange={(event) => void loginFromFile(event.target.files?.[0])}
            />
            <button
              type="button"
              disabled={!ready || busy || !configured}
              onClick={() => accessFile.current?.click()}
            >
              Iniciar sesión con archivo de acceso
            </button>
          </div>
        )}
        {message && (
          <p role="status" className="message">
            {message}
          </p>
        )}
        <button
          className="link-button"
          disabled={!ready}
          onClick={() => {
            setRequest(!request);
            setShowPassword(false);
            setMessage("");
          }}
        >
          {request ? "Volver a iniciar sesión" : "Request Access Full Admin"}
        </button>
        <a href="/" className="back-link">
          ← Volver al sitio
        </a>
      </div>
    </main>
  );
}

function VisualEditor() {
  const [page, setPage] = useState("/"),
    [revision, setRevision] =
      useState<Pick<Revision, "version" | "draft" | "published">>(
        initialRevision,
      ),
    [changes, setChanges] = useState<Record<string, string | null>>({}),
    [selected, setSelected] = useState<Selected | null>(null),
    [device, setDevice] = useState<keyof typeof devices>("desktop"),
    [preview, setPreview] = useState(false),
    [message, setMessage] = useState(""),
    [busy, setBusy] = useState(false),
    [reload, setReload] = useState(0),
    [historyRows, setHistoryRows] = useState<Revision[]>([]),
    [seo, setSeo] = useState<Content>({}),
    [frameFields, setFrameFields] = useState<{ key: string; label: string }[]>(
      [],
    ),
    [scale, setScale] = useState(1);
  const frame = useRef<HTMLIFrameElement>(null),
    canvas = useRef<HTMLDivElement>(null),
    docRef = useRef<Document | null>(null),
    changesRef = useRef(changes);
  changesRef.current = changes;
  useEffect(() => {
    let active = true;
    setBusy(true);
    setMessage("");
    setSelected(null);
    docRef.current = null;
    setChanges({});
    setHistoryRows([]);
    api(`revision?page=${encodeURIComponent(page)}`)
      .then((data) => {
        if (active) {
          setRevision(data);
          setReload((n) => n + 1);
        }
      })
      .catch((error) => active && setMessage(error.message))
      .finally(() => active && setBusy(false));
    return () => {
      active = false;
    };
  }, [page]);
  useEffect(() => {
    if (!canvas.current) return;
    const el = canvas.current;
    const observer = new ResizeObserver(() =>
      setScale(
        Math.min(1, Math.max(0.2, (el.clientWidth - 32) / devices[device])),
      ),
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [device]);
  useEffect(() => {
    docRef.current?.body.toggleAttribute("data-preview-mode", preview);
    if (preview) {
      setSelected(null);
      docRef.current
        ?.querySelectorAll("[contenteditable]")
        .forEach((node) => node.removeAttribute("contenteditable"));
    }
  }, [preview]);
  function change(key: string, value: string | null) {
    setChanges((previous) => ({ ...previous, [key]: value }));
  }
  function applyField(key: string, value: string, node?: HTMLElement) {
    change(key, value);
    const doc = docRef.current;
    if (!doc) return;
    for (const element of doc.querySelectorAll<HTMLElement>(
      "[data-cms-key],[data-cms-link],[data-cms-alt],[data-cms-poster]",
    )) {
      if (element.dataset.cmsKey === key) {
        if (
          element.dataset.cmsKind === "image" ||
          element.dataset.cmsKind === "video"
        ) {
          if (element.dataset.cmsSrc)
            element.style.backgroundImage = `url(${JSON.stringify(value)})`;
          else element.setAttribute("src", value);
        } else if (element !== node) element.textContent = value;
      }
      if (element.dataset.cmsLink === key) element.setAttribute("href", value);
      if (element.dataset.cmsAlt === key) element.setAttribute("alt", value);
      if (element.dataset.cmsPoster === key)
        element.setAttribute("poster", value);
    }
  }
  function selectNode(node: HTMLElement) {
    const doc = node.ownerDocument;
    doc.querySelectorAll("[data-cms-selected]").forEach((element) => {
      element.removeAttribute("data-cms-selected");
      element.removeAttribute("contenteditable");
    });
    node.setAttribute("data-cms-selected", "");
    const kind = node.dataset.cmsKind as FieldKind,
      key = node.dataset.cmsKey!;
    const value =
      kind === "image" || kind === "video"
        ? valueOfNode(node)
        : node.textContent || "";
    setSelected({
      key,
      kind,
      label:
        kind === "seo"
          ? "SEO · Encabezado"
          : kind === "image"
            ? "Imagen"
            : kind === "video"
              ? "Vídeo"
              : "Texto editable",
      value,
      node,
      link: node.dataset.cmsLink,
      alt: node.dataset.cmsAlt,
      poster: node.dataset.cmsPoster,
    });
    if (kind === "text" || kind === "seo") {
      node.contentEditable = "plaintext-only";
      node.focus();
    }
  }
  function frameLoaded() {
    const doc = frame.current?.contentDocument;
    if (
      !doc?.querySelector('meta[name="cervantes-preview"]') ||
      docRef.current === doc
    )
      return;
    docRef.current = doc;
    setFrameFields([
      ...new Map(
        [...doc.querySelectorAll<HTMLElement>("[data-cms-key]")].map((node) => [
          node.dataset.cmsKey!,
          {
            key: node.dataset.cmsKey!,
            label:
              node.dataset.cmsKind === "image" ||
              node.dataset.cmsKind === "video"
                ? `${node.dataset.cmsKind === "image" ? "Imagen" : "Vídeo"} · ${node.dataset.cmsKey?.split(".").slice(-2).join(" ")}`
                : (node.textContent || "").trim().slice(0, 90) ||
                  node.dataset.cmsKey!,
          },
        ]),
      ).values(),
    ]);
    for (const node of doc.querySelectorAll<HTMLElement>("[data-cms-key]"))
      node.title =
        node.dataset.cmsKind === "seo"
          ? "SEO · Editar encabezado"
          : node.dataset.cmsKind === "video"
            ? "Editar vídeo"
            : "Editar contenido";
    const style = doc.createElement("style");
    style.textContent = frameCSS;
    doc.head.append(style);
    doc.body.toggleAttribute("data-preview-mode", preview);
    const meta = (name: string) =>
      doc.querySelector(`meta[${name}]`)?.getAttribute("content") || "";
    setSeo({
      "seo.title": doc.title,
      "seo.description": meta('name="description"'),
      "seo.ogTitle": meta('property="og:title"'),
      "seo.ogDescription": meta('property="og:description"'),
      "seo.ogImage": meta('property="og:image"'),
    });
    doc.addEventListener("submit", (event) => event.preventDefault());
    doc.addEventListener("click", (event) => {
      const target = event.target as HTMLElement;
      event.preventDefault();
      if (doc.body.hasAttribute("data-preview-mode")) return;
      const node = target.closest<HTMLElement>("[data-cms-key]");
      if (!node) return;
      selectNode(node);
    });
    doc.addEventListener("input", (event) => {
      const node = (event.target as HTMLElement).closest<HTMLElement>(
        "[data-cms-key]",
      );
      if (node?.isContentEditable) {
        const value = node.textContent || "";
        applyField(node.dataset.cmsKey!, value, node);
        setSelected((old) =>
          old && old.key === node.dataset.cmsKey ? { ...old, value } : old,
        );
      }
    });
    for (const [key, value] of Object.entries(changesRef.current))
      if (value !== null) applyField(key, value);
  }
  // The sandboxed page can become usable before external assets finish loading.
  useEffect(() => {
    const timer = window.setInterval(() => {
      const doc = frame.current?.contentDocument;
      if (
        doc &&
        doc.readyState !== "loading" &&
        doc.querySelector('meta[name="cervantes-preview"]')
      )
        frameLoaded();
    }, 150);
    return () => clearInterval(timer);
  }, [page, reload]);
  function valueFor(key: string, fallback = "") {
    return changes[key] ?? revision.draft[key] ?? fallback;
  }
  async function save(
    action: "draft" | "publish" | "restore",
    payload = changes,
  ) {
    setBusy(true);
    setMessage("");
    try {
      const saved = await api(action, {
        page,
        version: revision.version,
        changes: payload,
      });
      setRevision(saved);
      setChanges({});
      setSelected(null);
      setReload((n) => n + 1);
      setMessage(
        action === "publish"
          ? "Página publicada."
          : action === "restore"
            ? "Versión recuperada como borrador."
            : "Borrador guardado.",
      );
    } catch (error) {
      setMessage((error as Error).message);
    } finally {
      setBusy(false);
    }
  }
  async function upload(file: File) {
    if (!selected) return;
    setBusy(true);
    try {
      const form = new FormData();
      form.append("file", file);
      const { id } = await api("upload", form);
      const value = `/api/studio/media/${id}?page=${encodeURIComponent(page)}`;
      applyField(selected.key, value);
      setSelected({ ...selected, value });
    } catch (error) {
      setMessage((error as Error).message);
    } finally {
      setBusy(false);
    }
  }
  const dirty = Object.keys(changes).length;
  return (
    <section className="editor">
      <div className="page-heading">
        <div>
          <h1>Full Admin · Editar sitio</h1>
          <p>
            WYSIWAVE ·{" "}
            {revision.version
              ? `Versión ${revision.version}`
              : "Contenido original"}
          </p>
        </div>
        <span className="approved">● Acceso autorizado</span>
      </div>
      <div className="toolbar">
        <label>
          Página
          <select
            value={page}
            onChange={(event) => {
              if (
                !dirty ||
                window.confirm("¿Descartar los cambios sin guardar?")
              )
                setPage(event.target.value);
            }}
          >
            {pages.map((path) => (
              <option key={path} value={path}>
                {path === "/" ? "Inicio · ES" : path}
              </option>
            ))}
          </select>
        </label>
        <div className="segmented">
          {Object.keys(devices).map((d) => (
            <button
              key={d}
              className={device === d ? "active" : ""}
              onClick={() => setDevice(d as keyof typeof devices)}
            >
              {d === "desktop"
                ? "Escritorio"
                : d === "tablet"
                  ? "Tableta"
                  : "Móvil"}
            </button>
          ))}
        </div>
        <button onClick={() => setPreview(!preview)}>
          {preview ? "Editar página" : "Vista previa"}
        </button>
        <button disabled={busy || !dirty} onClick={() => save("draft")}>
          Guardar borrador
        </button>
        <button
          className="green"
          disabled={
            busy ||
            (!dirty &&
              JSON.stringify(revision.draft) ===
                JSON.stringify(revision.published))
          }
          onClick={() =>
            window.confirm(
              "¿Publicar los cambios en esta versión del sitio?",
            ) && save("publish")
          }
        >
          Publicar
        </button>
      </div>
      <div className="legend">
        <span className="tag blue">✎ Contenido · Editar</span>
        <span className="tag red">SEO · Encabezados</span>
        <span className="tag muted">EasyBroker · Solo lectura</span>
        <span>
          {dirty ? `${dirty} cambios sin guardar` : "Borradores privados"}
        </span>
      </div>
      {message && (
        <p role="status" className="message">
          {message}
        </p>
      )}
      <div className="workbench">
        <div className="canvas" ref={canvas}>
          <div className="browser-bar">
            <span>● ● ●</span>
            <span>{page}</span>
            <span>{devices[device]} px</span>
          </div>
          <div
            className="frame-wrap"
            style={{ width: devices[device] * scale, height: 650 }}
          >
            <iframe
              key={`${page}:${reload}`}
              ref={frame}
              onLoad={frameLoaded}
              src={`${page}?studio-preview=1&v=${reload}`}
              sandbox="allow-same-origin"
              title="Página real · Editor visual"
              style={{
                width: devices[device],
                height: 650 / scale,
                transform: `scale(${scale})`,
              }}
            />
          </div>
        </div>
        <aside className="inspector">
          <label>
            Campos de la página
            <select
              value={selected?.key || ""}
              onChange={(event) => {
                const node = [
                  ...(docRef.current?.querySelectorAll<HTMLElement>(
                    "[data-cms-key]",
                  ) || []),
                ].find((item) => item.dataset.cmsKey === event.target.value);
                if (node) {
                  selectNode(node);
                  node.scrollIntoView({ block: "center" });
                }
              }}
            >
              <option value="">Selecciona un campo</option>
              {frameFields.map((field) => (
                <option value={field.key} key={field.key}>
                  {field.label}
                </option>
              ))}
            </select>
          </label>
          <h2>{selected?.label || "Contenido de la página"}</h2>
          {selected ? (
            <>
              <span
                className={`tag ${selected.kind === "seo" ? "red" : "blue"}`}
              >
                {selected.kind === "seo" ? "SEO" : "Editar"}
              </span>
              <label>
                {selected.kind === "image" || selected.kind === "video"
                  ? "URL del recurso"
                  : "Contenido"}
                <textarea
                  rows={5}
                  value={valueFor(selected.key, selected.value)}
                  onChange={(event) => {
                    applyField(selected.key, event.target.value);
                    setSelected({ ...selected, value: event.target.value });
                  }}
                />
              </label>
              {selected.kind === "image" && (
                <label>
                  Subir imagen
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/avif"
                    onChange={(event) =>
                      event.target.files?.[0] && upload(event.target.files[0])
                    }
                  />
                </label>
              )}
              {selected.link && (
                <label>
                  Enlace
                  <input
                    value={valueFor(
                      selected.link,
                      selected.node?.getAttribute("href") || "",
                    )}
                    onChange={(event) =>
                      applyField(selected.link!, event.target.value)
                    }
                  />
                </label>
              )}
              {selected.alt && (
                <label>
                  Texto alternativo
                  <input
                    value={valueFor(
                      selected.alt,
                      selected.node?.getAttribute("alt") || "",
                    )}
                    onChange={(event) =>
                      applyField(selected.alt!, event.target.value)
                    }
                  />
                </label>
              )}
              {selected.poster && (
                <label>
                  Portada del vídeo
                  <input
                    value={valueFor(
                      selected.poster,
                      selected.node?.getAttribute("poster") || "",
                    )}
                    onChange={(event) =>
                      applyField(selected.poster!, event.target.value)
                    }
                  />
                </label>
              )}
              <button
                onClick={() => {
                  change(selected.key, null);
                  setSelected(null);
                  setMessage(
                    "El campo recuperará su contenido original al guardar.",
                  );
                }}
              >
                Restaurar original
              </button>
            </>
          ) : (
            <p>
              Selecciona un campo marcado en la página para editarlo en
              contexto.
            </p>
          )}
          <details open>
            <summary>SEO de la página</summary>
            {Object.entries(seoFields).map(([key, label]) => (
              <label key={key}>
                {label}
                <textarea
                  rows={
                    key.includes("Description") || key === "seo.description"
                      ? 3
                      : 2
                  }
                  value={valueFor(key, seo[key] || "")}
                  onChange={(event) => change(key, event.target.value)}
                />
              </label>
            ))}
            <div className="search-preview">
              <small>Vista previa SEO</small>
              <b>{valueFor("seo.title", seo["seo.title"])}</b>
              <p>{valueFor("seo.description", seo["seo.description"])}</p>
            </div>
          </details>
          <details
            onToggle={(event) => {
              if (event.currentTarget.open)
                api(`history?page=${encodeURIComponent(page)}`)
                  .then(setHistoryRows)
                  .catch((error) => setMessage(error.message));
            }}
          >
            <summary>Historial de revisiones</summary>
            {historyRows.map((row) => (
              <div className="revision-row" key={row.id}>
                <span>
                  v{row.version} · {row.action} ·{" "}
                  {row.date_created
                    ? new Date(row.date_created).toLocaleString("es-MX")
                    : ""}
                </span>
                <button
                  disabled={busy}
                  onClick={() => {
                    if (
                      window.confirm("¿Recuperar esta revisión como borrador?")
                    ) {
                      const restored = Object.fromEntries(
                        Object.keys(revision.draft).map((key) => [key, null]),
                      );
                      save("restore", { ...restored, ...row.draft });
                    }
                  }}
                >
                  Recuperar
                </button>
              </div>
            ))}
            {!historyRows.length && <p>Sin revisiones guardadas.</p>}
          </details>
        </aside>
      </div>
    </section>
  );
}

type Property = {
  public_id: string;
  title: string;
  location?: string;
  title_image_thumb?: string;
  operations?: { formatted_amount?: string }[];
};
function Properties() {
  const [properties, setProperties] = useState<Property[]>([]),
    [page, setPage] = useState(1),
    [next, setNext] = useState(false),
    [message, setMessage] = useState("Cargando propiedades…");
  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/properties?page=${page}&limit=20&status=published`, {
      signal: controller.signal,
    })
      .then(async (response) => {
        if (!response.ok) throw Error();
        return response.json();
      })
      .then((data) => {
        setProperties(data.content || []);
        setNext(Boolean(data.pagination?.next_page));
        setMessage("");
      })
      .catch(() => {
        if (!controller.signal.aborted)
          setMessage("No se pudo consultar EasyBroker.");
      });
    return () => controller.abort();
  }, [page]);
  return (
    <section>
      <div className="page-heading">
        <h1>Propiedades</h1>
        <span className="tag muted">EasyBroker · Solo lectura</span>
      </div>
      {message && <p>{message}</p>}
      <div className="property-grid">
        {properties.map((property) => (
          <article key={property.public_id}>
            {property.title_image_thumb && (
              <img src={property.title_image_thumb} alt="" />
            )}
            <div>
              <small>{property.public_id}</small>
              <h3>{property.title}</h3>
              <p>{property.location}</p>
              <strong>{property.operations?.[0]?.formatted_amount}</strong>
              <a
                href={`/property/${encodeURIComponent(property.public_id)}`}
                target="_blank"
                rel="noreferrer"
              >
                Ver ficha ↗
              </a>
              <a
                href={`/admin?module=mailing&property=${encodeURIComponent(property.public_id)}`}
              >
                Añadir a campaña →
              </a>
              <a
                href={`/admin?module=crm&property=${encodeURIComponent(property.public_id)}`}
              >
                Registrar prospecto CRM →
              </a>
            </div>
          </article>
        ))}
      </div>
      <button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
        Anterior
      </button>{" "}
      <button disabled={!next} onClick={() => setPage((p) => p + 1)}>
        Siguiente
      </button>
    </section>
  );
}
export default function Studio({
  initialName,
  configured,
  superAdmin = false,
  directusAdminUrl,
}: {
  initialName: string;
  configured: boolean;
  superAdmin?: boolean;
  directusAdminUrl?: string;
}) {
  const [module, setModule] = useState(1);
  useEffect(() => {
    const target = new URLSearchParams(location.search).get("module");
    if (target === "crm") setModule(3);
    if (target === "mailing") setModule(6);
    if (target === "buffer") setModule(7);
    if (target === "olivia") setModule(4);
    if (target === "mindmap") setModule(5);
    if (target === "users" && superAdmin) setModule(10);
  }, [superAdmin]);
  if (!initialName) return <Auth configured={configured} />;
  return (
    <div className="studio-shell">
      <aside className="sidebar">
        <a href="/" className="studio-brand">
          <img
            className="studio-logo"
            src="/images/logo.png"
            alt="Cervantes Bienes Raíces"
          />
        </a>
        <nav>
          {moduleLabels.map(
            (label, i) =>
              (i !== 10 || superAdmin) && (
                <button
                  key={label}
                  className={module === i ? "selected" : ""}
                  onClick={() => setModule(i)}
                >
                  {label}
                </button>
              ),
          )}
        </nav>
        <footer>
          {superAdmin && (
            <span className="owner-badge">Superadministrador</span>
          )}
          <span>{initialName}</span>
          <button
            onClick={async () => {
              await api("logout", {});
              location.reload();
            }}
          >
            Cerrar sesión
          </button>
        </footer>
      </aside>
      <main className="studio-main">
        {module === 1 ? (
          <VisualEditor />
        ) : module === 2 ? (
          <Properties />
        ) : module === 0 ? (
          <>
            <div className="page-heading">
              <h1>Resumen</h1>
              <span className="approved">● Full Admin conectado</span>
            </div>
            <div className="connection-grid">
              <article className="connection">
                <h3>Editar sitio</h3>
                <p>Contenido, SEO, medios y publicación.</p>
                <button className="green" onClick={() => setModule(1)}>
                  Abrir WYSIWAVE
                </button>
              </article>
              <article className="connection">
                <h3>Propiedades</h3>
                <p>Catálogo EasyBroker en consulta.</p>
                <button onClick={() => setModule(2)}>Ver propiedades</button>
              </article>
            </div>
          </>
        ) : (
          <>
            <div className="page-heading">
              <h1>{moduleLabels[module]}</h1>
            </div>
            {[3, 5, 6, 7, 8].includes(module) ? (
              <CrmModules
                key={module}
                module={module}
                superAdmin={superAdmin}
              />
            ) : module === 4 ? (
              <OliviaWorkspace />
            ) : module === 10 && superAdmin ? (
              <UsersAdmin />
            ) : (
              <div className="connection-grid">
                <article className="connection">
                  <h3>Directus</h3>
                  <span className="approved">● CMS conectado</span>
                  <p>Acceso autorizado, revisiones y publicación.</p>
                  {superAdmin && (
                    <button onClick={() => setModule(10)}>
                      Administrar usuarios y solicitudes
                    </button>
                  )}
                </article>
                <CrmConnectionsPanel />
                <OliviaConnection onOpen={() => setModule(4)} />
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
