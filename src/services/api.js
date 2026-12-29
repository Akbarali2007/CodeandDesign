import axios from "axios";

const rawBaseUrl =
  process.env.NEXT_PUBLIC_API_URL || "https://my-data-coral.vercel.app/api";

const normalizedBaseUrl = rawBaseUrl.replace(/\/+$/, "");
const apiOrigin = normalizedBaseUrl.replace(/\/api$/i, "");

const api = axios.create({
  baseURL: normalizedBaseUrl,
  withCredentials: true,
  timeout: 30000,
});

let onUnauthorizedCallback = null;

export const setUnauthorizedHandler = (handler) => {
  onUnauthorizedCallback = typeof handler === "function" ? handler : null;
};

/**
 * Resolves relative paths, Cloudinary/HTTP URLs, or thumbnail objects
 * into a clean browser-ready image URL.
 */
export const resolveImageUrl = (input) => {
  if (!input) return "";

  const raw =
    typeof input === "object"
      ? input.url || input.secure_url || input.path || ""
      : String(input);

  const trimmed = raw.trim();
  if (!trimmed) return "";

  if (
    /^https?:\/\//i.test(trimmed) ||
    /^data:image\//i.test(trimmed) ||
    /^blob:/i.test(trimmed)
  ) {
    return trimmed;
  }

  const cleanPath = trimmed.replace(/^\/+/, "");
  return `${apiOrigin}/${cleanPath}`;
};

api.interceptors.request.use(
  (config) => {
    if (typeof config.url === "string") {
      config.url = config.url.replace(/^\/+/, "/");
    }

    if (typeof window !== "undefined") {
      try {
        const token = localStorage.getItem("cd_token");
        if (token && token.trim()) {
          const bearerValue = `Bearer ${token.trim()}`;
          if (typeof config.headers?.set === "function") {
            if (!config.headers.get("Authorization")) {
              config.headers.set("Authorization", bearerValue);
            }
          } else {
            config.headers = config.headers || {};
            if (!config.headers.Authorization) {
              config.headers.Authorization = bearerValue;
            }
          }
        }
      } catch {
        // Ignore storage access errors (e.g., restricted browser context)
      }
    }

    if (config.data instanceof FormData) {
      if (typeof config.headers?.delete === "function") {
        config.headers.delete("Content-Type");
      } else if (config.headers) {
        delete config.headers["Content-Type"];
      }
    }

    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;

    if (status === 401 && typeof window !== "undefined") {
      try {
        localStorage.removeItem("cd_token");
      } catch {
        // Ignore storage errors
      }
      if (onUnauthorizedCallback) {
        onUnauthorizedCallback(error);
      }
    }

    const message =
      error?.response?.data?.message ||
      error?.message ||
      "Something went wrong. Please try again.";

    error.friendlyMessage = message;
    return Promise.reject(error);
  }
);

export const profileApi = {
  get: (config) => api.get("/profile", config),
  update: (payload, config) => api.put("/profile", payload, config),
};

export const categoriesApi = {
  getAll: (params, config) => api.get("/categories", { params, ...config }),
  create: (payload, config) => api.post("/categories", payload, config),
  update: (id, payload, config) => api.put(`/categories/${id}`, payload, config),
  remove: (id, config) => api.delete(`/categories/${id}`, config),
};

export const projectsApi = {
  getAll: (params, config) => api.get("/projects", { params, ...config }),
  getBySlug: (slug, config) =>
    api.get(`/projects/${encodeURIComponent(slug)}`, config),
  create: (payload, config) => api.post("/projects", payload, config),
  update: (id, payload, config) => api.put(`/projects/${id}`, payload, config),
  remove: (id, config) => api.delete(`/projects/${id}`, config),
};

export const servicesApi = {
  getAll: (params, config) => api.get("/services", { params, ...config }),
  create: (payload, config) => api.post("/services", payload, config),
  update: (id, payload, config) => api.put(`/services/${id}`, payload, config),
  remove: (id, config) => api.delete(`/services/${id}`, config),
};

export const testimonialsApi = {
  getAll: (params, config) => api.get("/testimonials", { params, ...config }),
  create: (payload, config) => api.post("/testimonials", payload, config),
  update: (id, payload, config) =>
    api.put(`/testimonials/${id}`, payload, config),
  remove: (id, config) => api.delete(`/testimonials/${id}`, config),
};

export const inquiriesApi = {
  create: (payload, config) => api.post("/messages", payload, config),
  getAll: (params, config) => api.get("/messages", { params, ...config }),
  updateStatus: (id, payload, config) =>
    api.patch(`/messages/${id}`, payload, config),
  remove: (id, config) => api.delete(`/messages/${id}`, config),
};

export default api;