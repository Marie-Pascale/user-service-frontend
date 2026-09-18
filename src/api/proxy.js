export function buildApiUrl(path) {
  const base = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}
