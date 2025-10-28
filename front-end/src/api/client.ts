import axios from "axios";
import type { AxiosRequestConfig } from "axios";

// Base Axios instance
export const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || import.meta.env.VITE_API_BACKUP_URL,
  withCredentials: true, // for cookies/auth
  headers: {
    "Content-Type": "application/json", // default for JSON requests
  },
});

// Optional helper to attach/remove JWT token globally
export function setAuthToken(token?: string) {
  if (token) {
    axiosClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete axiosClient.defaults.headers.common['Authorization'];
  }
}

/**
 * Wrapper for POST requests that automatically switches Content-Type
 * based on payload type (JSON vs FormData)
 */
export async function post<T = any>(
  url: string,
  data: any,
  config?: AxiosRequestConfig
) {
  // If the payload is FormData, remove Content-Type so browser sets it
  const headers =
    data instanceof FormData
      ? { ...config?.headers, "Content-Type": undefined }
      : { ...config?.headers };

  return axiosClient.post<T>(url, data, { ...config, headers });
}

export default axiosClient;
