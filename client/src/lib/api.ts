/**
 * Thin API client for the Express backend.
 *
 * In development Vite proxies `/api` to http://localhost:4000 (see
 * vite.config.ts). In production set VITE_API_BASE_URL to the deployed
 * backend origin, e.g. https://lahari-portfolio-api.onrender.com
 */

const BASE = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/$/, '');

export type ContactPayload = {
  name: string;
  email: string;
  website?: string;
  message: string;
};

export type ApiResult = {
  ok: boolean;
  message: string;
};

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  });

  // The backend always answers JSON, but a proxy/cold-start failure may not.
  const body = await res.json().catch(() => ({}));

  if (!res.ok) {
    const detail =
      typeof (body as { message?: string }).message === 'string'
        ? (body as { message: string }).message
        : `Request failed (${res.status})`;
    throw new Error(detail);
  }

  return body as T;
}

/** POST /api/contact - sends the contact form to the inbox. */
export function sendContactMessage(payload: ContactPayload) {
  return request<ApiResult>('/api/contact', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

/** GET /api/projects - optional CMS-lite project feed. */
export function fetchProjects<T>() {
  return request<{ ok: boolean; projects: T[] }>('/api/projects');
}
