// Calendar layout follows the existing Suites Mine weekly planner, with real CRM dates and filters.
import { useMemo, useState } from "react";
import { mexicoLocal, type Campaign } from "@/lib/studio/marketing";
export type CalendarPublication = {
  id: string;
  title: string;
  scheduledAt?: string;
  status: string;
  deliveries?: { provider?: string; channel?: string; state?: string }[];
};
type Item = {
  id: string;
  title: string;
  date: string;
  type: "Evento" | "Mailing" | "Red social";
  status: string;
  detail: string;
  href?: string;
};
const isoDay = (date: Date) => date.toISOString().slice(0, 10);
const shift = (date: Date, days: number) =>
  new Date(date.getTime() + days * 86400000);
export default function MarketingCalendar({
  campaigns,
  posts,
}: {
  campaigns: Campaign[];
  posts: CalendarPublication[];
}) {
  const today = mexicoLocal(new Date().toISOString()).slice(0, 10);
  const [anchor, setAnchor] = useState(today),
    [view, setView] = useState<"month" | "week" | "list">("month"),
    [kind, setKind] = useState("Todos");
  const [selected, setSelected] = useState<string>(today);
  const items = useMemo<Item[]>(
    () =>
      [
        ...campaigns
          .filter((campaign) => Boolean(campaign.sendWindow && mexicoLocal(campaign.sendWindow)))
          .map((campaign) => ({
            id: campaign.id,
            title: campaign.subject || campaign.month,
            date: campaign.sendWindow!,
            type: "Mailing" as const,
            status: campaign.status,
            detail: "Fecha prevista de mailing",
            href: `/admin?module=mailing&campaign=${encodeURIComponent(campaign.id)}`,
          })),
        ...campaigns.flatMap((campaign) =>
          campaign.events
            .filter((event) => Boolean(mexicoLocal(event.date)))
            .map((event) => ({
              id: event.id,
              title: event.title,
              date: event.date,
              type: "Evento" as const,
              status: "Borrador editorial",
              detail: event.venue || event.category,
              href: `/admin?module=mailing&campaign=${encodeURIComponent(campaign.id)}`,
            })),
        ),
        ...posts
          .filter((post) =>
            Boolean(post.scheduledAt && mexicoLocal(post.scheduledAt)),
          )
          .map((post) => ({
            id: post.id,
            title: post.title,
            date: post.scheduledAt!,
            type: "Red social" as const,
            status: post.status,
            detail:
              post.deliveries
                ?.map((delivery) => delivery.channel || delivery.provider)
                .filter(Boolean)
                .join(", ") || "Pulse Social",
          })),
      ].sort((a, b) => a.date.localeCompare(b.date)),
    [campaigns, posts],
  );
  const monthStart = new Date(anchor.slice(0, 7) + "-01T12:00:00Z"),
    anchorDate = new Date(anchor + "T12:00:00Z");
  const start =
    view === "week"
      ? shift(anchorDate, -(anchorDate.getUTCDay() + 6) % 7)
      : shift(monthStart, -(monthStart.getUTCDay() + 6) % 7);
  const days = Array.from({ length: view === "week" ? 7 : 42 }, (_, index) =>
    shift(start, index),
  );
  const filtered = items.filter(
    (item) => kind === "Todos" || item.type === kind,
  );
  const period = filtered.filter((item) =>
    view === "week"
      ? mexicoLocal(item.date) >= isoDay(start) &&
        mexicoLocal(item.date) < isoDay(shift(start, 7))
      : mexicoLocal(item.date).startsWith(anchor.slice(0, 7)),
  );
  function navigate(delta: number) {
    if (view === "week") setAnchor(isoDay(shift(anchorDate, delta * 7)));
    else {
      const month = new Date(monthStart);
      month.setUTCMonth(month.getUTCMonth() + delta);
      setAnchor(isoDay(month));
    }
  }
  const label = new Intl.DateTimeFormat("es-MX", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(monthStart);
  const selectedItems = filtered.filter((item) =>
    mexicoLocal(item.date).startsWith(selected),
  );
  return (
    <section className="marketing-calendar">
      <div className="page-heading">
        <div>
          <h2>Calendario de marketing</h2>
          <p>
            Eventos y publicaciones de PulseCRM · horario de Ciudad de México.
          </p>
        </div>
        <a className="button" href="/admin?module=mailing">
          Abrir Studio Mailing
        </a>
      </div>
      <div className="calendar-toolbar">
        <div className="calendar-period">
          <button onClick={() => navigate(-1)}>‹</button>
          <strong>{label}</strong>
          <button onClick={() => navigate(1)}>›</button>
          <button
            onClick={() => {
              setAnchor(today);
              setSelected(today);
            }}
          >
            Hoy
          </button>
        </div>
        <div className="segmented">
          <button
            className={view === "month" ? "active" : ""}
            onClick={() => setView("month")}
          >
            Mes
          </button>
          <button
            className={view === "week" ? "active" : ""}
            onClick={() => setView("week")}
          >
            Semana
          </button>
          <button
            className={view === "list" ? "active" : ""}
            onClick={() => setView("list")}
          >
            Lista
          </button>
        </div>
        <label>
          Tipo
          <select
            value={kind}
            onChange={(event) => setKind(event.target.value)}
          >
            {["Todos", "Evento", "Mailing", "Red social"].map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="calendar-workspace">
        <div className="connection calendar-main">
          {view === "list" ? (
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>Fecha y hora</th>
                    <th>Acción</th>
                    <th>Tipo</th>
                    <th>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {period.map((item) => (
                    <tr key={item.id}>
                      <td>{mexicoLocal(item.date).replace("T", " ")}</td>
                      <td>{item.title}</td>
                      <td>{item.type}</td>
                      <td>{item.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {!period.length && (
                <p>No hay acciones guardadas en este período.</p>
              )}
            </div>
          ) : (
            <div className="calendar-grid">
              {["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"].map((day) => (
                <strong className="calendar-weekday" key={day}>
                  {day}
                </strong>
              ))}
              {days.map((day) => {
                const key = isoDay(day),
                  rows = filtered.filter((item) =>
                    mexicoLocal(item.date).startsWith(key),
                  );
                return (
                  <div
                    className={`calendar-cell ${key.slice(0, 7) !== anchor.slice(0, 7) ? "outside" : ""} ${key === selected ? "chosen" : ""}`}
                    key={key}
                  >
                    <button
                      onClick={() => setSelected(key)}
                      className="calendar-day"
                    >
                      {day.getUTCDate()}
                    </button>
                    {rows.slice(0, 3).map((item) => (
                      <button
                        onClick={() => setSelected(key)}
                        key={item.id}
                        className={`calendar-event ${item.type === "Red social" ? "social" : ""}`}
                      >
                        <small>{mexicoLocal(item.date).slice(11)}</small>
                        {item.title}
                      </button>
                    ))}
                    {rows.length > 3 && (
                      <button onClick={() => setSelected(key)}>
                        +{rows.length - 3}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
        <aside className="calendar-aside">
          <article className="connection">
            <h3>Este período</h3>
            <strong className="calendar-count">{period.length} acciones</strong>
            <p>
              {period.filter((item) => item.type === "Evento").length} eventos ·{" "}
              {period.filter((item) => item.type === "Red social").length}{" "}
              publicaciones
            </p>
          </article>
          <article className="connection">
            <h3>{selected}</h3>
            {selectedItems.map((item) => (
              <div className="calendar-detail" key={item.id}>
                <span className="tag muted">{item.type}</span>
                <b>{item.title}</b>
                <p>
                  {mexicoLocal(item.date).slice(11)} · {item.detail} ·{" "}
                  {item.status}
                </p>
                {item.href && <a href={item.href}>Editar campaña →</a>}
              </div>
            ))}
            {!selectedItems.length && <p>Sin acciones en esta fecha.</p>}
          </article>
        </aside>
      </div>
    </section>
  );
}
