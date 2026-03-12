const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? '').trim();
const ADMIN_API_KEY = (import.meta.env.VITE_ADMIN_API_KEY ?? '').trim();

const normalizePath = (path) => {
  if (/^https?:\/\//i.test(path)) return path;
  if (!API_BASE_URL) return path;
  const base = API_BASE_URL.replace(/\/+$/, '');
  let suffix = `/${path.replace(/^\/+/, '')}`;
  if (base.endsWith('/api') && suffix.startsWith('/api/')) {
    suffix = suffix.slice(4);
  }
  return `${base}${suffix}`;
};

const toErrorMessage = (payload, fallback) => {
  if (payload?.error?.message) {
    return payload.error.message;
  }
  if (payload?.message) return payload.message;
  if (typeof payload === 'string' && payload.trim()) return payload.trim();
  return fallback;
};

export const apiRequest = async (path, options = {}) => {
  const {
    method = 'GET',
    body,
    headers = {},
    admin = false,
    signal
  } = options;

  const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;

  const requestHeaders = {
    ...headers
  };

  if (!isFormData && body !== undefined && !requestHeaders['Content-Type']) {
    requestHeaders['Content-Type'] = 'application/json';
  }

  if (admin && ADMIN_API_KEY && !requestHeaders['x-admin-key']) {
    requestHeaders['x-admin-key'] = ADMIN_API_KEY;
  }

  let response;
  try {
    response = await fetch(normalizePath(path), {
      method,
      headers: requestHeaders,
      body:
        body === undefined
          ? undefined
          : isFormData
          ? body
          : typeof body === 'string'
          ? body
          : JSON.stringify(body),
      signal
    });
  } catch {
    throw new Error('Network request failed.');
  }

  const rawText = await response.text();
  let payload = null;
  if (rawText) {
    try {
      payload = JSON.parse(rawText);
    } catch {
      payload = rawText;
    }
  }

  if (!response.ok) {
    const error = new Error(toErrorMessage(payload, `Request failed with status ${response.status}.`));
    error.status = response.status;
    error.details = payload?.error?.details ?? null;
    throw error;
  }

  return payload;
};
