import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../keystatic.config";
import { adminEnabled } from "@/lib/admin";

type Handler = (request: Request) => Promise<Response>;

const notFound = () => new Response("Not Found", { status: 404, headers: { "Cache-Control": "no-store" } });

/** Created only when the admin exists (src/lib/admin.ts), so a build without it has no handler. */
const handlers = adminEnabled() ? makeRouteHandler({ config }) : null;

export const GET: Handler = (request) => (handlers ? handlers.GET(request) : Promise.resolve(notFound()));
export const POST: Handler = (request) => (handlers ? handlers.POST(request) : Promise.resolve(notFound()));
