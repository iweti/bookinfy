export async function GET() {
  const api = process.env.BOOKINFY_API_URL;
  if (api) {
    try {
      const response = await fetch(new URL("/healthz", api), {
        cache: "no-store",
        redirect: "error",
        signal: AbortSignal.timeout(5000),
      });
      if (response.ok && (await response.json()).ok === true) {
        return Response.json({ ok: true, api: "ready" });
      }
    } catch {
      // The upstream API could not be reached or returned an invalid response.
    }
  }
  return Response.json({ ok: false, api: "unavailable" }, { status: 503 });
}
