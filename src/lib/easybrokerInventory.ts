const PROPERTIES_URL = "https://api.easybroker.com/v1/properties";

export async function fetchPropertyPage(page: number, limit: number, statuses: string[]) {
  const url = new URL(PROPERTIES_URL);
  url.searchParams.set("page", String(page));
  url.searchParams.set("limit", String(limit));
  for (const status of statuses) url.searchParams.append("search[statuses][]", status);

  const response = await fetch(url, {
    headers: { accept: "application/json", "X-Authorization": process.env.EB_API_KEY! },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error("Error al consultar EasyBroker");
  return response.json();
}

export async function fetchPropertyInventory(limit: number, statuses: string[]) {
  const content = [];
  let page = 1;
  while (true) {
    const data = await fetchPropertyPage(page, limit, statuses);
    if (!Array.isArray(data.content)) throw new Error("Catálogo de EasyBroker no disponible");
    content.push(...data.content);
    if (!data.pagination?.next_page) return { content, pagination: data.pagination };
    // EasyBroker returns next_page as a URL, while its page parameter is numeric.
    page += 1;
  }
}
