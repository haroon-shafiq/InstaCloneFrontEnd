export interface Author {
    id: string;
    userName: string;
    email: string;
    avatarUrl?: string;
}

export type Comment = {
    id: string;
    content: string;
    parentId: string | null;
    createdAt: string;
    author: {
        id: string;
        userName: string;
        avatarUrl: string | null;
    };
    replyToUser?: {
        userName: string;
        avatarUrl: string | null;
    } | null;
    replyToComment?: {
        content: string;
        author: { userName: string };
    };
    replies?: Comment[];
    repliesLoaded?: boolean;
    showReplies?: boolean;
    likesCount?: number;
    likedByMe?: boolean;
    _count?: {
        replies: number;
    };
};
export interface CommentSectionProps {
    postId: string;
}
export interface CommentItemProps {
    c: Comment;
    isReply?: boolean;
    rootId?: string;
    onReply: (info: {
        parentId: string;
        targetCommentId: string;
        userName: string;
        userId: string;
        content: string;
    }) => void;
    onToggleLike?: (commentId: string) => void;
}
