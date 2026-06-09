export interface Post {
    author: {
        avatarUrl?: string;
        userName: string;
        email: string;
        id: string;
    };
    id: string;
    description: string;
    imageUrl: string;
    createdAt: string;
    updatedAt: string;
}

export interface PostCardProps {
    post: Post;
}
export interface Post {
    id: string;
    description: string;
    imageUrl: string;
    createdAt: string;
}