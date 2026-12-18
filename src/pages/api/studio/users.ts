import type { APIRoute } from "astro";
import { assertOrigin, errorResponse, json } from "@/lib/studio/server";
import { listUsers, manageUsers } from "@/lib/studio/users";

export const GET: APIRoute = async (context) => {
  try {
    return json(await listUsers(context));
  } catch (error) {
    return errorResponse(error);
  }
};
export const POST: APIRoute = async (context) => {
  try {
    assertOrigin(context);
    return json(await manageUsers(context, await context.request.json()));
  } catch (error) {
    return errorResponse(error);
  }
};
