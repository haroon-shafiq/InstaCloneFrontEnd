import axios from "axios";
import { env } from "@/config/env";
import { toast } from "sonner";

export const apiInstance = axios.create({
  baseURL: env.apiUrl,
  timeout: 10000,
  withCredentials: true,
});

apiInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    toast.error(error.response?.data?.message || "An error occurred");
    return Promise.reject(error); 
  }
);