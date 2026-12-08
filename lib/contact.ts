const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LIMITS = { name: 100, email: 200, phone: 40, interest: 60, message: 4000 } as const;

export type ContactData = { name: string; email: string; phone: string; interest: string; message: string };

/** Contact form validation, shared by the API route. Returns clean data, or an error message for the visitor. */
export function validateContact(body: unknown): ContactData | string {
  if (!body || typeof body !== "object") return "Invalid request.";
  const b = body as Record<string, unknown>;
  const data = {} as ContactData;
  for (const key of Object.keys(LIMITS) as (keyof ContactData)[]) {
    const v = b[key] ?? "";
    if (typeof v !== "string") return "Invalid request.";
    data[key] = v.trim();
    if (data[key].length > LIMITS[key]) return `Please shorten your ${key}.`;
  }
  if (!data.name) return "Please tell us your name.";
  if (!EMAIL.test(data.email)) return "Please enter a valid email address.";
  return data;
}
