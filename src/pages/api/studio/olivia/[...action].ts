import type { APIRoute } from "astro";
import { assertOrigin, errorResponse, json } from "@/lib/studio/server";
import { oliviaRequest } from "@/lib/studio/olivia";

export const GET: APIRoute = async (context) => {
  try {
    return json(await oliviaRequest(context, context.params.action || ""));
  } catch (error) {
    return errorResponse(error);
  }
};
export const POST: APIRoute = async (context) => {
  try {
    assertOrigin(context);
    return json(
      await oliviaRequest(
        context,
        context.params.action || "",
        await context.request.json(),
      ),
    );
  } catch (error) {
    return errorResponse(error);
  }
};
