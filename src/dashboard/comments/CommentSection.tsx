'use client'
import { useState, useEffect } from "react";
import { CornerDownRight, X } from "lucide-react";
import { useSession } from "next-auth/react";
import { createComment, getCommentByPostId, getRepliesByParentId } from "@/services/Comment";
import { Comment, CommentSectionProps } from "@/types/Comment";
import { Skeleton } from "@/ui/Skeleton";
import { CommentItem } from "./CommentItem";
import { createLike, deleteLike, getLikes } from "@/services/Like";
import { LikeResult } from "@/types/Like";
import { decorateComment } from "@/utils/CommentUtils";

export const CommentSection = ({ postId }: CommentSectionProps) => {
    const { data: session } = useSession();
    const [comments, setComments] = useState<Comment[]>([]);
    const [commentLikes, setCommentLikes] = useState<LikeResult[]>([]);
    const [commentText, setCommentText] = useState("");
    const [replyingTo, setReplyingTo] = useState<{
        parentId: string;
        targetCommentId: string;
        userName: string;
        userId: string;
        content: string;
    } | null>(null);
    const [loadingComments, setLoadingComments] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        const fetchComments = async () => {
            try {
                setLoadingComments(true);
                const res = await getCommentByPostId(postId);
                console.log("Response of comments ==>>", res)
                setComments(res.data || []);
            } catch {
                console.error("Failed to fetch comments");
            } finally {
                setLoadingComments(false);
            }
        };
        fetchComments();
    }, [postId]);

    useEffect(() => {
        if (!session?.user?.id) return;
        const fetchLikes = async () => {
            try {
                const res = await getLikes();
                const all: LikeResult[] = res.data || [];
                setCommentLikes(all.filter((l) => l.classType === "Comment"));
            } catch {
                console.error("Failed to fetch comment likes");
            }
        };
        fetchLikes();
    }, [session?.user?.id]);

    const handleLoadReplies = async (commentId: string) => {
        const comment = comments.find((c) => c.id === commentId);
        if (comment?.repliesLoaded) {
            setComments((prev) =>
                prev.map((c) =>
                    c.id === commentId ? { ...c, showReplies: !c.showReplies } : c
                )
            );
            return;
        }
        try {
            const res = await getRepliesByParentId(commentId);
            setComments((prev) =>
                prev.map((c) => {
                    if (c.id !== commentId) return c;
                    const serverIds = new Set(res.data.map((r: Comment) => r.id));
                    console.log("Served Ids=>>", serverIds)
                    const optimisticOnly = (c.replies || []).filter((r) => !serverIds.has(r.id));
                    return {
                        ...c,
                        replies: [...res.data, ...optimisticOnly],
                        repliesLoaded: true,
                        showReplies: true,
                    };
                })
            );
        } catch {
            console.error("Failed to load replies");
        }
    };

    const handleSubmitComment = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!commentText.trim()) return;

        try {
            setSubmitting(true);
            const res = await createComment(
                commentText.trim(),
                postId,
                replyingTo?.targetCommentId,
                replyingTo?.userId,
            );

            const newComment: Comment = {
                ...res.data,
                replies: [],
                repliesLoaded: false,
                showReplies: false,
                likesCount: 0,
                likedByMe: false,
                author: {
                    id: session?.user?.id ?? "",
                    userName: session?.user?.name ?? "",
                    avatarUrl: session?.user?.image ?? "",
                },
                replyToComment: replyingTo
                    ? { content: replyingTo.content, author: { userName: replyingTo.userName } }
                    : undefined,
            };

            if (replyingTo) {
                setComments((prev) =>
                    prev.map((c) =>
                        c.id === replyingTo.parentId
                            ? {
                                ...c,
                                replies: [...(c.replies || []), newComment],
                                _count: { replies: (c._count?.replies ?? 0) + 1 },
                                showReplies: true,
                                repliesLoaded: true,
                            }
                            : c
                    )
                );
            } else {
                setComments((prev) => [newComment, ...prev]);
            }

            setCommentText("");
            setReplyingTo(null);
        } catch {
            console.error("Comment failed");
        } finally {
            setSubmitting(false);
        }
    };
    const handleToggleLike = async (commentId: string) => {
        const userId = session?.user?.id;
        if (!userId) return;

        const alreadyLiked = commentLikes.some(
            (l) => l.classId === commentId && l.userId === userId
        );

        try {
            if (alreadyLiked) {
                await deleteLike(commentId);
                setCommentLikes((prev) =>
                    prev.filter((l) => !(l.classId === commentId && l.userId === userId))
                );
            } else {
                const result = await createLike(commentId, "Comment");
                setCommentLikes((prev) => [...prev, result.data]);
            }
        } catch {
            console.error("Comment like toggle failed");
        }
    };
    const decoratedComments = comments.map((c) =>
        decorateComment(c, commentLikes, session?.user?.id)
    );
    console.log(" Decorated Comment =>>> ", decoratedComments)
    return (
        <div className="px-4 pb-4 border-t border-gray-50 pt-3 space-y-3">
            {loadingComments ? (
                <div className="space-y-2"><Skeleton /></div>
            ) : comments.length === 0 ? (
                <p className="text-xs text-gray-400">No comments yet. Be the first!</p>
            ) : (
                <div className="space-y-3 max-h-48 overflow-y-auto pr-1">
                    {decoratedComments.map((c) => (
                        <div key={c.id} className="space-y-1.5">

                            <CommentItem
                                c={c}
                                rootId={c.id}
                                onReply={setReplyingTo}
                                onToggleLike={handleToggleLike}
                            />

                            {(c._count?.replies > 0 || (c.replies && c.replies.length > 0)) && (
                                <button
                                    type="button"
                                    onClick={() => handleLoadReplies(c.id)}
                                    className="ml-8 text-[10px] font-semibold text-gray-400 hover:text-[#FE3643] flex items-center gap-1 transition-colors"
                                >
                                    <span className="w-4 h-px bg-gray-300 inline-block" />
                                    {c.showReplies
                                        ? "Hide replies"
                                        : `View ${c._count?.replies ?? c.replies?.length} ${(c._count?.replies ?? c.replies?.length) === 1
                                            ? "reply"
                                            : "replies"
                                        }`}
                                </button>
                            )}

                            {c.showReplies && c.replies && c.replies.length > 0 && (
                                <div className="space-y-2 border-l-2 border-gray-100 ml-3 pl-3">
                                    {c.replies.map((reply) => (
                                        <CommentItem
                                            key={reply.id}
                                            c={reply}
                                            isReply
                                            rootId={c.id}
                                            onReply={setReplyingTo}
                                            onToggleLike={handleToggleLike}
                                        />
                                    ))}
                                </div>
                            )}

                        </div>
                    ))}
                </div>
            )}

            {replyingTo && (
                <div className="bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 space-y-1">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5 text-xs text-[#FE3643]">
                            <CornerDownRight className="w-3 h-3" />
                            <span>
                                Replying to{" "}
                                <span className="font-semibold">@{replyingTo.userName}</span>
                            </span>
                        </div>
                        <button
                            type="button"
                            onClick={() => setReplyingTo(null)}
                            className="text-gray-400 hover:text-gray-600"
                        >
                            <X className="w-3 h-3" />
                        </button>
                    </div>
                    <p className="text-[10px] text-gray-400 truncate border-l-2 border-gray-300 pl-2">
                        {replyingTo.content}
                    </p>
                </div>
            )}

            <form onSubmit={handleSubmitComment} className="flex items-center gap-2">
                <input
                    type="text"
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder={
                        replyingTo
                            ? `Reply to @${replyingTo.userName}...`
                            : "Add a comment..."
                    }
                    className="flex-1 text-sm bg-gray-50 border border-gray-200 rounded-full px-3.5 py-1.5 placeholder-gray-300 focus:outline-none focus:border-[#FE3643] focus:bg-white transition-all"
                />
                <button
                    type="submit"
                    disabled={!commentText.trim() || submitting}
                    className="text-sm font-semibold text-[#FE3643] disabled:text-gray-300 transition-colors px-1"
                >
                    {submitting ? "..." : "Post"}
                </button>
            </form>
        </div>
    );
};
