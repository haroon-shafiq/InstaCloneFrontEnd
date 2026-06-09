export interface LikeResult {
    id: string;
    userId: string;
    classId: string;
    classType: string;
    createdAt: string;
    user?: {
        userName: string;
        email: string;
        avatarUrl?: string;
    };
}

