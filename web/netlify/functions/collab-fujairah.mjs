import { getDeployStore, getStore } from "@netlify/blobs";
import { fujairah } from "../collab-runtime/fujairah-runtime.mjs";

const base = "/collab/api/fujairah";
export const config = {
  path: ["/collab/api/fujairah/sessions", "/collab/api/fujairah/session", "/collab/api/fujairah/actions"],
};

export function createFujairahHandler({ domain, ...options }) {
  if (domain?.createFujairahHandler) return domain.createFujairahHandler({ base, ...options });
  return () => Response.json(
    { code: "demo_unavailable", error: "This build does not include the Fujairah demo." },
    { status: 404, headers: { "Cache-Control": "private, no-store", Vary: "X-Fujairah-Session, X-Fujairah-Role" } },
  );
}

export default function handler(request, context) {
  const deployID = context?.deploy?.id;
  const options = { name: "collab-fujairah-v1", consistency: "strong" };
  return createFujairahHandler({
    domain: fujairah,
    getStore: () => deployID ? getDeployStore({ ...options, deployID }) : getStore(options),
  })(request);
}
