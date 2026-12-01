const GHL_BASE_URL = "https://services.leadconnectorhq.com";
const GHL_API_VERSION = "2021-07-28";

async function ghlFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const token = process.env.GHL_PRIVATE_TOKEN;
  if (!token) {
    throw new Error("GHL_PRIVATE_TOKEN is not set. Add it to .env.local before using this form.");
  }

  const res = await fetch(`${GHL_BASE_URL}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      Version: GHL_API_VERSION,
      Accept: "application/json",
      "Content-Type": "application/json",
      ...init?.headers,
    },
    cache: "no-store",
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`GHL API ${res.status}: ${body}`);
  }

  return res.json() as Promise<T>;
}

/**
 * Upserts a GHL contact and adds tags, without touching any tags the
 * contact already has from another funnel. Deliberately a two-step write,
 * not a single upsert-with-tags call: GHL's POST /contacts/upsert docs
 * state its `tags` field "will overwrite all current tags associated with
 * the contact." The separate POST /contacts/:contactId/tags endpoint only
 * adds tags, so it can't destroy anything the upsert (or anything else)
 * already set.
 */
export async function ghlUpsertContactWithTags(params: {
  email: string;
  source: string;
  tags: string[];
}): Promise<void> {
  const locationId = process.env.GHL_LOCATION_ID;
  if (!locationId) {
    throw new Error("GHL_LOCATION_ID is not set.");
  }

  const contact = await ghlFetch<{ contact: { id: string } }>("/contacts/upsert", {
    method: "POST",
    body: JSON.stringify({
      locationId,
      email: params.email,
      source: params.source,
    }),
  });

  await ghlFetch(`/contacts/${contact.contact.id}/tags`, {
    method: "POST",
    body: JSON.stringify({ tags: params.tags }),
  });
}
