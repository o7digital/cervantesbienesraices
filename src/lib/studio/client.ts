export const sessionExpiredEvent = "cervantes-session-expired";

export async function studioResponse<T>(response: Response, fallback: string): Promise<T> {
  const data = await response.json();
  if (!response.ok) {
    if (data.code === "SESSION_EXPIRED")
      window.dispatchEvent(new Event(sessionExpiredEvent));
    throw new Error(data.error || fallback);
  }
  return data;
}
