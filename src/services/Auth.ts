import { apiInstance } from "@/lib/axios";
import {ROUTES} from "../constants/Routes"
import {AxiosResponse } from "axios";
import { LoginRequest, RegisterRequest } from "@/types/Form.type";
import { env } from "@/config/env";


export const register = async (data: RegisterRequest): Promise<AxiosResponse> => {
  const result = await apiInstance.post(ROUTES.API_ROUTES.REGISTER, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return result.data;
};

export const login = async (data: LoginRequest):Promise<AxiosResponse> => {
    const result = await apiInstance.post(ROUTES.API_ROUTES.LOGIN, data);
    return result.data;
}


export const loginWithOAuth = async (profileData: {
  email: string;
  userName: string;
  avatarUrl: string;
  provider: string;
  providerId: string;
}) => {
  const result = await apiInstance.post(ROUTES.API_ROUTES.OAUTH_PROVIDER, profileData);
  return result.data;
};

