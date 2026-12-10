const API_URL =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV ? "http://127.0.0.1:8000" : "");

if (!API_URL) {
  throw new Error("VITE_API_URL must be configured for production deployment.");
}

export default API_URL.replace(/\/+$/, "");
