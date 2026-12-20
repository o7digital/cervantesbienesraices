// Server-only. Identity and resource permissions remain the responsibility of each gateway.
export async function checkStudioLicense(scope: "studio:crm" | "studio:olivia") {
  const credential = process.env.STUDIO_LICENSE_CREDENTIAL;
  const tenant = process.env.STUDIO_CRM_TENANT_ID;
  const binding = process.env.STUDIO_LICENSE_SITE?.toLowerCase();
  const base = process.env.STUDIO_CRM_API_URL?.replace(/\/$/, "");
  if (!credential || !tenant || !binding || !base || !/^[\w-]{43}$/.test(credential)) return 503;
  const post = (path: string, token: string, data: object) =>
    fetch(base + "/licenses/" + path, {
      method: "POST",
      cache: "no-store",
      redirect: "error",
      headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(5000),
    });
  try {
    if (new URL(base).protocol !== "https:") return 503;
    const response = await post("token", credential, {});
    if (!response.ok) return [401,403].includes(response.status) ? 403 : 503;
    const token = (await response.json()).access_token;
    if (typeof token !== "string" || !/^[\w-]{43}$/.test(token)) return 503;
    const decision = await post("authorize", token, {scope});
    if (!decision.ok) return [401,403].includes(decision.status) ? 403 : 503;
    const verified = await decision.json();
    return verified.scope === scope && verified.binding === binding && verified.tenantId === tenant ? 200 : 403;
  } catch {
    return 503;
  }
}
