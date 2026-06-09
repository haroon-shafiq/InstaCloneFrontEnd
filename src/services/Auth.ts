import { apiInstance } from "@/lib/axios";
import { ROUTES } from "../constants/Routes"
import { AxiosResponse } from "axios";
import { LoginRequest, RegisterRequest } from "@/types/Form";
import { ApiResponseData } from "@/types/ApiResponse";

export const register = async (data: RegisterRequest): Promise<ApiResponseData> => {
  try {
    const result = await apiInstance.post(ROUTES.API_ROUTES.REGISTER, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return result.data;
  } catch (error) {
    console.log(error)
    throw error;
  }
};

export const login = async (data: LoginRequest): Promise<AxiosResponse> => {
  try {
    const result = await apiInstance.post(ROUTES.API_ROUTES.LOGIN, data);
    return result.data;
  } catch (error) {
    console.log(error)
    throw error;
  }
}


export const loginWithOAuth = async (profileData: {
  email: string;
  userName: string;
  avatarUrl: string;
  provider: string;
  providerId: string;
}) => {
  try {
    const result = await apiInstance.post(ROUTES.API_ROUTES.OAUTH_PROVIDER, profileData);
    return result.data;
  } catch (error) {
    console.log(error)
    throw error;
  }
};

