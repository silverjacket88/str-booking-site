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

  const text = await res.text();
  return (text ? JSON.parse(text) : {}) as T;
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

export interface GhlContact {
  id: string;
  firstName?: string | null;
  email?: string | null;
  tags?: string[];
  customFields?: { id: string; value: unknown }[];
}

type FieldValues = Record<string, string>;

function toCustomFields(fields: FieldValues) {
  return Object.entries(fields).map(([key, value]) => ({ key, field_value: value }));
}

function locationIdOrThrow(): string {
  const locationId = process.env.GHL_LOCATION_ID;
  if (!locationId) throw new Error("GHL_LOCATION_ID is not set.");
  return locationId;
}

/** Create or update a contact. Never sends `tags` (see the note above). */
export async function ghlUpsertContact(params: {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  source: string;
  fields: FieldValues;
}): Promise<{ id: string; phone: string | null }> {
  const { fields, ...rest } = params;
  const data = await ghlFetch<{ contact: { id: string; phone?: string | null } }>("/contacts/upsert", {
    method: "POST",
    // JSON.stringify drops undefined, so a blank email or phone never
    // overwrites one the contact already has.
    body: JSON.stringify({
      locationId: locationIdOrThrow(),
      ...rest,
      customFields: toCustomFields(fields),
    }),
  });
  return { id: data.contact.id, phone: data.contact.phone ?? null };
}

/** The contact that already holds this phone number, if any (GHL allows only one). */
export async function ghlFindByPhone(phone: string): Promise<GhlContact | null> {
  const q = new URLSearchParams({ locationId: locationIdOrThrow(), number: phone });
  const data = await ghlFetch<{ contact?: GhlContact | null }>(`/contacts/search/duplicate?${q}`);
  return data.contact ?? null;
}

export async function ghlUpdateFields(contactId: string, fields: FieldValues): Promise<void> {
  await ghlFetch(`/contacts/${contactId}`, {
    method: "PUT",
    body: JSON.stringify({ customFields: toCustomFields(fields) }),
  });
}

export async function ghlAddTags(contactId: string, tags: string[]): Promise<void> {
  await ghlFetch(`/contacts/${contactId}/tags`, { method: "POST", body: JSON.stringify({ tags }) });
}

export async function ghlRemoveTags(contactId: string, tags: string[]): Promise<void> {
  await ghlFetch(`/contacts/${contactId}/tags`, {
    method: "DELETE",
    body: JSON.stringify({ tags }),
  });
}

export async function ghlAddNote(contactId: string, body: string): Promise<void> {
  await ghlFetch(`/contacts/${contactId}/notes`, { method: "POST", body: JSON.stringify({ body }) });
}

export async function ghlFindByTag(tag: string): Promise<GhlContact[]> {
  const pageLimit = 100;
  const all: GhlContact[] = [];
  for (let page = 1; page <= 10; page++) {
    const data = await ghlFetch<{ contacts?: GhlContact[] }>("/contacts/search", {
      method: "POST",
      body: JSON.stringify({
        locationId: locationIdOrThrow(),
        page,
        pageLimit,
        filters: [{ field: "tags", operator: "eq", value: tag }],
      }),
    });
    const batch = data.contacts ?? [];
    all.push(...batch);
    if (batch.length < pageLimit) break;
  }
  return all;
}
