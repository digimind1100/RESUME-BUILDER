const DEFAULT_API_BASE = "https://resume-builder-backend-66wy.onrender.com/api";

export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ||
  import.meta.env.VITE_API_URL ||
  DEFAULT_API_BASE
).replace(/\/+$/, "");

export function apiUrl(path) {
  const cleanPath = String(path || "").replace(/^\/+/, "");
  return `${API_BASE_URL}/${cleanPath}`;
}
