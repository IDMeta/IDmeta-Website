// Serves the Bahasa Indonesia site (www.idmetagroup.id) from /site-id in this same project.
// Shared assets (CSS, JS, fonts, images, /api) are served from the project root for both hosts.

export const config = {
  // Skip static assets and the contact API; everything else reaches the host check below.
  matcher: [
    "/((?!api/|fonts/|favicon/|brand_assets/|.*\\.(?:css|js|mjs|png|jpe?g|gif|svg|webp|ico|woff2?|ttf|pdf)$).*)",
  ],
};

const ID_HOSTS = new Set(["www.idmetagroup.id", "idmetagroup.id"]);
const ID_BASE = "https://www.idmetagroup.id";

function isIdHost(host: string): boolean {
  // Branch previews of the .id build (idmeta-website-git-idmetagroup-id-*.vercel.app) render as .id for testing.
  return ID_HOSTS.has(host) || host.includes("-git-idmetagroup-id-");
}

export default function middleware(request: Request) {
  const url = new URL(request.url);
  const host = (request.headers.get("host") || url.hostname).toLowerCase();
  const path = url.pathname;

  if (isIdHost(host)) {
    if (host === "idmetagroup.id") {
      return Response.redirect(ID_BASE + path + url.search, 301);
    }
    if (path.startsWith("/site-id")) {
      return Response.redirect(new URL(path.slice("/site-id".length) || "/", url), 301);
    }
    const target = new URL(path === "/" ? "/site-id/" : "/site-id" + path.replace(/\/$/, ""), url);
    target.search = url.search;
    return new Response(null, { headers: { "x-middleware-rewrite": target.toString() } });
  }

  // On idmetagroup.com the Bahasa build is not a public path: send it to the .id site.
  if (path === "/site-id" || path.startsWith("/site-id/")) {
    return Response.redirect(ID_BASE + (path.slice("/site-id".length) || "/"), 301);
  }

  return new Response(null, { headers: { "x-middleware-next": "1" } });
}
