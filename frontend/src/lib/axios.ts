import axios from "axios";
import { auth } from "../providers/firebase.provider";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
});

api.interceptors.request.use(async (config) => {
  const user = auth.currentUser;
  if (user) {
    try {
      const token = await user.getIdToken();
      config.headers.Authorization = `Bearer ${token}`;
    } catch {
      // If we can't obtain a token, proceed without it — the server will
      // respond with 401 if authentication is required.
    }
  }
  return config;
});
