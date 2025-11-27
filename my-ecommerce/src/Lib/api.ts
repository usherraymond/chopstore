

console.log('API_URL =', process.env.NEXT_PUBLIC_API_URL);


const API_URL = process.env.NEXT_PUBLIC_API_URL;



export type ApiOptions = {
  useCredentials?: boolean;
};

export async function api<T = any>(
  path: string,
  init?: RequestInit,
  opts?: ApiOptions
): Promise<T> {
  const headers = new Headers(init?.headers ?? {});
  headers.set('Content-Type', 'application/json');

  if (!opts?.useCredentials) {
    const token = typeof window !== 'undefined' ? localStorage.getItem('access_token') : null;
    if (token) headers.set('Authorization', `Bearer ${token}`);
  }

  const res = await fetch(`${API_URL}${path}`, {
    ...init,
    headers,
    credentials: opts?.useCredentials ? 'include' : (init?.credentials ?? 'same-origin'),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`API ${res.status}: ${text}`);
  }

  const contentType = res.headers.get('content-type') ?? '';
  if (contentType.includes('application/json')) return res.json();
  return (await res.text()) as unknown as T;
}







