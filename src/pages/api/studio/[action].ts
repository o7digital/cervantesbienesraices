import type { APIRoute } from "astro";
import {
  assertOrigin,
  configured,
  errorResponse,
  history,
  json,
  latest,
  login,
  logout,
  requestAccess,
  requireSession,
  saveRevision,
  StudioError,
  cms,
} from "@/lib/studio/server";
import { validPage } from "@/lib/studio/model";

export const GET: APIRoute = async (context) => {
  try {
    const action = context.params.action;
    if (action === "status") return json({ configured: configured() });
    const session = await requireSession(context);
    if (action === "session")
      return json({ name: session.name, superAdmin: session.superAdmin });
    const page = context.url.searchParams.get("page");
    if (!validPage(page))
      throw new StudioError(400, "Selecciona una página válida.");
    if (action === "revision")
      return json(
        (await latest(page, session.access)) || {
          version: 0,
          draft: {},
          published: {},
        },
      );
    if (action === "history") return json(await history(page, session));
    return json({ error: "No encontrado" }, 404);
  } catch (error) {
    return errorResponse(error);
  }
};
export const POST: APIRoute = async (context) => {
  try {
    assertOrigin(context);
    const action = context.params.action;
    if (action === "upload") {
      const session = await requireSession(context);
      const form = await context.request.formData(),
        file = form.get("file");
      if (
        !(file instanceof File) ||
        file.size > 3_500_000 ||
        !["image/jpeg", "image/png", "image/webp", "image/avif"].includes(
          file.type,
        )
      )
        throw new StudioError(
          400,
          "Selecciona una imagen JPG, PNG, WebP o AVIF de hasta 3,5 MB.",
        );
      const signature = Buffer.from((await file.arrayBuffer()).slice(0, 32));
      const valid =
        file.type === "image/jpeg"
          ? signature[0] === 255 && signature[1] === 216
          : file.type === "image/png"
            ? signature
                .subarray(0, 8)
                .equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))
            : file.type === "image/webp"
              ? signature.toString("ascii", 0, 4) === "RIFF" &&
                signature.toString("ascii", 8, 12) === "WEBP"
              : signature.toString("ascii", 4, 8) === "ftyp" &&
                /avif|avis/.test(signature.toString("ascii"));
      if (!valid)
        throw new StudioError(
          400,
          "El archivo no coincide con el tipo de imagen.",
        );
      const upload = new FormData();
      upload.append("file", file);
      const result = await cms("/files", session.access, "POST", upload);
      return json({ id: result.id });
    }
    const body = await context.request.json();
    if (action === "login") return json(await login(context, body));
    if (action === "request") return json(await requestAccess(body), 201);
    if (action === "logout") {
      await logout(context);
      return json({ ok: true });
    }
    const session = await requireSession(context);
    if (action === "draft" || action === "publish" || action === "restore")
      return json(
        await saveRevision(
          body.page,
          body.version,
          body.changes,
          action,
          session,
        ),
      );
    return json({ error: "No encontrado" }, 404);
  } catch (error) {
    return errorResponse(error);
  }
};
