import { apiInstance } from "@/lib/axios";
import { ROUTES } from "../constants/Routes";
import { AxiosResponse } from "axios";


export interface CreatePostType {
    description?: string;
    imageUrl: File;
}

export const createPost = async (data: FormData): Promise<AxiosResponse> => {
    try {
        const result = await apiInstance.post(ROUTES.API_ROUTES.CREATE_POST, data, {
            headers: {
                "Content-Type": "multipart/form-data",
            }
        });
        return result.data;
    } catch (error) {
        console.log("createPost error:", error);
        console.log("createPost status:", error.response?.status);
        throw error;
    }
}
export const getUserPost = async (): Promise<AxiosResponse> => {
    try {
        const result = await apiInstance.get(ROUTES.API_ROUTES.GET_USER_POST)
        return result.data;
    } catch (error) {
        console.log(error)
        throw error;
    }
}
export const getAllPost = async (): Promise<AxiosResponse> => {
    try {
        const result = await apiInstance.get(ROUTES.API_ROUTES.GET_ALL_POST)
        return result.data;
    } catch (error) {
        console.log(error)
        throw error;
    }
}