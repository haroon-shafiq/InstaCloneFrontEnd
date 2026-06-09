import { Comment } from "@/types/Comment";
import { LikeResult } from "@/types/Like";

export function decorateComment(comment: Comment, likes: LikeResult[], userId: string | undefined): Comment {
    const commentLikes = likes.filter((l) => l.classId === comment.id && l.classType === "Comment");
    console.log("commentLikes", commentLikes)
    return {
        ...comment,
        likesCount: commentLikes.length,
        likedByMe: commentLikes.some((l) => l.userId === userId),
        replies: comment.replies?.map((r) => decorateComment(r, likes, userId)),
    };
}