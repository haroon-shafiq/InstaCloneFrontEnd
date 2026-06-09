import axios from "axios";
import { env } from "@/config/env";
import { toast } from "sonner";
import { getSession, signOut } from "next-auth/react";

export const apiInstance = axios.create({
  baseURL: env.apiUrl,
  timeout: 10000,
});

apiInstance.interceptors.request.use(async (config) => {
  const session = await getSession();
  const token = session?.accessToken;

  if (token) {
    config.headers.set("Authorization", `Bearer ${token}`);
  }
  return config;
});


apiInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      toast.error("Session Expired. Please login again")
      await signOut({ callbackUrl: "/signin" });
      return Promise.reject(error);
    }

    // toast.error(error.response?.data?.message);
    return Promise.reject(error);
  }
);