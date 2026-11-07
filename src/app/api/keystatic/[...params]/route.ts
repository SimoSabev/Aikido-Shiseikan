import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../keystatic.config";
import { adminEnabled, adminEnabledFor } from "@/lib/admin";

type Handler = (request: Request) => Promise<Response>;

const notFound = () => new Response("Not Found", { status: 404, headers: { "Cache-Control": "no-store" } });

/** Created only when the admin exists (src/lib/admin.ts), so a build without it has no handler. */
const handlers = adminEnabled() ? makeRouteHandler({ config }) : null;

/** Every request checks its Host too: in development only a local name passes (no DNS rebinding). */
const allowed = (request: Request) => adminEnabledFor(request.headers.get("host"));

export const GET: Handler = (request) =>
  handlers && allowed(request) ? handlers.GET(request) : Promise.resolve(notFound());
export const POST: Handler = (request) =>
  handlers && allowed(request) ? handlers.POST(request) : Promise.resolve(notFound());
