import type { APIRoute } from "astro";
import {
  assertOrigin,
  errorResponse,
  json,
  requireSession,
} from "@/lib/studio/server";
import {
  connectCrm,
  crmConfigured,
  crmRequest,
  disconnectCrm,
} from "@/lib/studio/crm";
export const GET: APIRoute = async (context) => {
  try {
    await requireSession(context);
    if (context.params.action === "status")
      return json({ configured: crmConfigured() });
    return json(await crmRequest(context, context.params.action || "", "GET"));
  } catch (error) {
    return errorResponse(error);
  }
};
export const POST: APIRoute = async (context) => {
  try {
    assertOrigin(context);
    const input = await context.request.json();
    if (context.params.action === "connect")
      return json(await connectCrm(context, input));
    if (context.params.action === "disconnect") {
      await requireSession(context);
      disconnectCrm(context);
      return json({ ok: true });
    }
    return json(
      await crmRequest(context, context.params.action || "", "POST", input),
    );
  } catch (error) {
    return errorResponse(error);
  }
};
