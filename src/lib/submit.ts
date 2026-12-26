import { school } from './content';
export type FormKind = 'admission' | 'contact' | 'career';
const endpoints: Record<FormKind, string | undefined> = {
  admission: import.meta.env.VITE_ADMISSION_ENDPOINT,
  contact: import.meta.env.VITE_CONTACT_ENDPOINT,
  career: import.meta.env.VITE_CAREER_ENDPOINT,
};
export type Result = { status: 'sent' } | { status: 'unconfigured'; mailto: string };

/** POSTs multipart/form-data when an endpoint is configured. Never reports success otherwise. */
export async function submitForm(kind: FormKind, data: Record<string, unknown>): Promise<Result> {
  const url = endpoints[kind];
  if (!url) {
    const body = Object.entries(data).filter(([, v]) => !(v instanceof File)).map(([k, v]) => `${k}: ${v === true ? 'Yes' : v}`).join('\n');
    return { status: 'unconfigured', mailto: `mailto:${school.email}?subject=${encodeURIComponent(`Website ${kind} enquiry`)}&body=${encodeURIComponent(body)}` };
  }
  const fd = new FormData();
  Object.entries(data).forEach(([k, v]) => fd.append(k, v instanceof File ? v : String(v)));
  const res = await fetch(url, { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  return { status: 'sent' };
}
