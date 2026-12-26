export class ApiError extends Error {
  constructor(status) {
    super("Request failed");
    this.status = status;
  }
}

async function send(path, options = {}) {
  const res = await fetch(`/api${path}`, {
    ...options,
    credentials: "same-origin", // session lives in an HttpOnly cookie
    signal: AbortSignal.timeout(10000),
  });
  if (res.status === 401) window.dispatchEvent(new Event("auth:expired"));
  if (!res.ok) throw new ApiError(res.status);
  return res.status === 204 ? null : res.json();
}

export const get = (path) => send(path);

export async function post(path, body) {
  const { csrfToken } = await send("/auth/csrf");
  return send(path, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-CSRF-Token": csrfToken },
    body: JSON.stringify(body ?? {}),
  });
}
