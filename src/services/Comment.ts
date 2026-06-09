import { ROUTES } from "@/constants/Routes";
import { apiInstance } from "@/lib/axios";
import { AxiosResponse } from "axios";

export const createComment = async (
    content: string,
    postId: string,
    parentId?: string | null,
    replyToUserId?: string | null,
): Promise<AxiosResponse> => {
    try {
        const result = await apiInstance.post(ROUTES.API_ROUTES.CREATE_COMMENT, {
            content,
            postId,
            parentId: parentId || undefined,
            replyToUserId: replyToUserId || undefined,
        });
        return result.data;
    } catch (error) {
        console.error(error);
        throw error;
    }
};


export const getCommentByPostId = async (postId: string): Promise<AxiosResponse> => {
    try {
        const result = await apiInstance.get(ROUTES.API_ROUTES.GET_COMMENTS_BY_POST_ID, {
            params: { postId }
        });
        return result.data;
    } catch (error) {
        console.error(error);
        throw error;
    }
};
export const getRepliesByParentId = async (parentId: string): Promise<AxiosResponse> => {
    try {
        const result = await apiInstance.get(ROUTES.API_ROUTES.GET_REPLIES_BY_PARENT_ID(parentId));
        return result.data;
    } catch (error) {
        console.error(error);
        throw error;
    }
};