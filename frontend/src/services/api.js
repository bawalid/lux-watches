import axios from "axios";

const baseURL =
  import.meta.env.VITE_API_URL ||
  "https://lux-watches-backend.onrender.com/api";

const api = axios.create({
  baseURL,
});

export const getAssetUrl = (path) => {
  if (!path) {
    return "";
  }

  if (/^https?:\/\//i.test(path)) {
    return path;
  }

  const apiOrigin = new URL(baseURL).origin;
  return `${apiOrigin}${path.startsWith("/") ? path : `/${path}`}`;
};

export default api;
