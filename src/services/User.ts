import { ROUTES } from "@/constants/Routes";
import { apiInstance } from "@/lib/axios";
import { AxiosResponse } from "axios";

export const getAllUsers = async (): Promise<AxiosResponse> => {
    try {
        const result = await apiInstance.get(ROUTES.API_ROUTES.GET_ALL_USERS)
        console.log("Result===...", result)
        return result.data;
    } catch (error) {
        console.log(error)
        throw error;
    }
}