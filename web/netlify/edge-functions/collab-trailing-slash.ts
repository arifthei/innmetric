/**
 * Canonical demo URLs end in a slash: /collab/, /collab2/, /collab2/partners/ireckonu/, /collab2/partners/torus-legacy/.
 * A netlify.toml redirect cannot do this because Netlify matches /path and /path/ to the same rule, which
 * would loop, and edge function `path` also matches trailing slashes; netlify.toml uses `pattern` so this
 * only runs on slash-less paths.
 */
export default async function collabTrailingSlash(request: Request): Promise<Response | undefined> {
  const url = new URL(request.url);
  if (url.pathname.endsWith("/")) return undefined;
  url.pathname = `${url.pathname}/`;
  return new Response(null, { status: 301, headers: { Location: `${url.pathname}${url.search}` } });
}
