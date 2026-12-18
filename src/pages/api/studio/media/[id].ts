import type { APIRoute } from "astro";
import { published, requireSession } from "@/lib/studio/server";
import { validPage } from "@/lib/studio/model";
export const GET: APIRoute = async (context) => {
  const page = context.url.searchParams.get("page"),
    id = context.params.id || "";
  if (!validPage(page) || !/^[a-f0-9-]{36}$/i.test(id))
    return new Response(null, { status: 404 });
  const target = `/api/studio/media/${id}?page=${encodeURIComponent(page)}`;
  let token = process.env.STUDIO_READ_TOKEN || "",
    privateAsset = false;
  const values = await published(page);
  if (!Object.values(values).includes(target)) {
    try {
      const session = await requireSession(context);
      token = session.access;
      privateAsset = true;
    } catch {
      return new Response(null, { status: 404 });
    }
  }
  try {
    const response = await fetch(
      new URL(`/assets/${id}`, process.env.STUDIO_CMS_URL),
      {
        headers: { Authorization: `Bearer ${token}` },
        signal: AbortSignal.timeout(15000),
      },
    );
    const type = response.headers.get("content-type") || "";
    if (
      !response.ok ||
      !["image/jpeg", "image/png", "image/webp", "image/avif"].includes(type)
    )
      return new Response(null, { status: 404 });
    return new Response(response.body, {
      headers: {
        "Content-Type": type,
        "Cache-Control": privateAsset
          ? "private, no-store"
          : "public, max-age=300",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new Response(null, { status: 503 });
  }
};
