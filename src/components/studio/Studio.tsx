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
import { sessionExpiredEvent, studioResponse } from "@/lib/studio/client";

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
  return studioResponse<any>(response, "No se pudo completar la operación.");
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
const modulePaths = ["overview", "site", "properties", "crm", "olivia", "mindmap", "mailing", "buffer", "calendar", "settings", "users"];
const overviewModules = [
  { index: 1, title: "Editar sitio", description: "Edición visual, SEO, medios y revisiones.", action: "Abrir editor" },
  { index: 2, title: "Propiedades", description: "Catálogo inmobiliario de EasyBroker.", action: "Ver catálogo" },
  { index: 3, title: "CRM", description: "Prospectos, contactos, oportunidades y tareas.", action: "Abrir CRM" },
  { index: 4, title: "Olivia IA", description: "Conversaciones, atención humana y perfil del asistente.", action: "Ver conversaciones" },
  { index: 5, title: "Mapa mental", description: "Temas, ideas y borradores editoriales.", action: "Abrir mapa" },
  { index: 6, title: "Mailing", description: "Diseño de newsletters y campañas mensuales.", action: "Editar campañas" },
  { index: 7, title: "Redes sociales", description: "Canales Buffer, borradores y publicaciones.", action: "Gestionar redes" },
  { index: 8, title: "Calendario", description: "Eventos y publicaciones de marketing.", action: "Ver calendario" },
  { index: 9, title: "Configuración", description: "Estado de las conexiones de Cervantes.", action: "Ver conexiones" },
  { index: 10, title: "Usuarios y accesos", description: "Permisos, cuentas y solicitudes de acceso.", action: "Administrar usuarios" },
];
function moduleIndex(target: string | null, superAdmin: boolean) {
  const index = modulePaths.indexOf(target || "site");
  return index < 0 || (index === 10 && !superAdmin) ? 1 : index;
}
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

function Auth({ configured, expired = false }: { configured: boolean; expired?: boolean }) {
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
            : expired ? "Tu sesión ha terminado. Inicia sesión para volver al módulo que estabas utilizando." : "Ingresa con tu cuenta autorizada."}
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
    [revisionAttempt, setRevisionAttempt] = useState(0),
    [loadedPage, setLoadedPage] = useState(""),
    [frameError, setFrameError] = useState(false),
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
    setLoadedPage("");
    setFrameError(false);
    setFrameFields([]);
    setSeo({});
    docRef.current = null;
    setChanges({});
    setHistoryRows([]);
    api(`revision?page=${encodeURIComponent(page)}`)
      .then((data) => {
        if (active) {
          setRevision(data);
          setLoadedPage(page);
          setReload((n) => n + 1);
        }
      })
      .catch((error) => active && setMessage(error.message))
      .finally(() => active && setBusy(false));
    return () => {
      active = false;
    };
  }, [page, revisionAttempt]);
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
    if (!doc?.querySelector('meta[name="cervantes-preview"]')) {
      if (doc?.readyState === "complete") {
        setFrameError(true);
        void api("session").catch(() => {});
      }
      return;
    }
    if (docRef.current === doc) return;
    setFrameError(false);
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
        <button disabled={busy || loadedPage !== page || frameError || !dirty} onClick={() => save("draft")}>
          Guardar borrador
        </button>
        <button
          className="green"
          disabled={
            busy || loadedPage !== page || frameError ||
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
            {loadedPage === page && !frameError ? <iframe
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
            /> : <div className="frame-status" role="status">
              <p>{busy ? "Cargando la página…" : frameError ? "No se pudo cargar la página." : "No se pudo obtener la revisión."}</p>
              {!busy && <button onClick={() => {
                if (frameError) {
                  setFrameError(false);
                  setReload((n) => n + 1);
                } else setRevisionAttempt((n) => n + 1);
              }}>Volver a cargar</button>}
            </div>}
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
  initialModule = null,
}: {
  initialName: string;
  configured: boolean;
  superAdmin?: boolean;
  initialModule?: string | null;
}) {
  const [module, setModule] = useState(() => moduleIndex(initialModule, superAdmin));
  const [sessionExpired, setSessionExpired] = useState(false);
  useEffect(() => {
    const sync = () => setModule(moduleIndex(new URLSearchParams(location.search).get("module"), superAdmin));
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, [superAdmin]);
  useEffect(() => {
    if (!initialName) return;
    const expired = () => setSessionExpired(true);
    const check = () => {
      if (document.visibilityState === "visible")
        void api("session").catch(() => {});
    };
    window.addEventListener(sessionExpiredEvent, expired);
    document.addEventListener("visibilitychange", check);
    const timer = window.setInterval(check, 5 * 60 * 1000);
    check();
    return () => {
      window.removeEventListener(sessionExpiredEvent, expired);
      document.removeEventListener("visibilitychange", check);
      window.clearInterval(timer);
    };
  }, [initialName]);
  function openModule(index: number) {
    const url = new URL(location.href);
    url.searchParams.set("module", modulePaths[index]);
    url.searchParams.delete("property");
    url.searchParams.delete("campaign");
    history.pushState(null, "", url);
    setModule(index);
  }
  if (!initialName || sessionExpired) return <Auth configured={configured} expired={sessionExpired} />;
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
                  aria-current={module === i ? "page" : undefined}
                  onClick={() => openModule(i)}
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
            <div className="connection-grid overview-grid">
              {overviewModules.filter(({ index }) => index !== 10 || superAdmin).map(({ index, title, description, action }) => (
                <article key={index} className="connection">
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <button onClick={() => openModule(index)}>{action} →</button>
                </article>
              ))}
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
                    <button onClick={() => openModule(10)}>
                      Administrar usuarios y solicitudes
                    </button>
                  )}
                </article>
                <CrmConnectionsPanel />
                <OliviaConnection onOpen={() => openModule(4)} />
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
