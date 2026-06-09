import { ROUTES } from "@/constants/Routes";
import { apiInstance } from "@/lib/axios";
import { AxiosResponse } from "axios";

export const createLike = async (classId: string, classType: string): Promise<AxiosResponse> => {
    try {
        const result = await apiInstance.post(ROUTES.API_ROUTES.CREATE_LIKE, {
            classId: classId,
            classType: classType
        });
        console.log("Result===...", result);
        return result.data;
    } catch (error) {
        console.error(error);
        throw error;
    }
}
export const deleteLike = async (classId: string): Promise<AxiosResponse> => {
    try {
        const result = await apiInstance.delete(ROUTES.API_ROUTES.DELETE_LIKE, {
            data: { classId }
        });
        console.log("Delete Result===...", result);
        return result.data;
    }
    catch (error) {
        console.error(error);
        throw error;
    }
}
export const getLikes = async () => {
    try {
        const result = await apiInstance.get(ROUTES.API_ROUTES.GET_LIKE);
        console.log("Result===...", result);
        return result.data;
    } catch (error) {
        console.error(error);
        throw error;
    }
}