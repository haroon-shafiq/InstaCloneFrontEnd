import { ROUTES } from "@/constants/Routes";
import { apiInstance } from "@/lib/axios";
import { AxiosResponse } from "axios";

export const followUser = async (followingId: string): Promise<AxiosResponse> => {
    try {
        const result = await apiInstance.post(ROUTES.API_ROUTES.FOLLOW_USER, {
            followingId: followingId
        });
        console.log("Result===...", result);
        return result.data;
    } catch (error) {
        console.error(error);
        throw error;
    }
}


export const unfollowUser = async (followingId: string): Promise<AxiosResponse> => {
    try {
        const result = await apiInstance.delete(ROUTES.API_ROUTES.FOLLOW_USER, {
            data: {
                followingId: followingId
            }
        });

        console.log("Result===...", result);
        return result.data;
    } catch (error) {
        console.error("Unfollow API Error:", error);
        throw error;
    }
}

export const getFollowings = async (): Promise<AxiosResponse> => {
    try {
        const result = await apiInstance.get(ROUTES.API_ROUTES.GET_FOLLOWINGS);
        console.log("Result===...", result);
        return result.data;
    } catch (error) {
        console.error(error);
        throw error;
    }
}
export const getFollowers = async (): Promise<AxiosResponse> => {
    try {
        const result = await apiInstance.get(ROUTES.API_ROUTES.GET_FOLLOWERS);
        console.log("Result===...", result);
        return result.data;
    } catch (error) {
        console.error(error);
        throw error;
    }
}
