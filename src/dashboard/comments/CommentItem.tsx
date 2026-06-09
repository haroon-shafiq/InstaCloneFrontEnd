'use client'
import { formatDistanceToNow } from "date-fns";
import { Heart } from "lucide-react";
import Image from "next/image";
import { CommentItemProps } from "@/types/Comment";

export const CommentItem = ({ c, isReply = false, rootId, onReply, onToggleLike }: CommentItemProps) => (
    <div className={`flex items-start gap-2 ${isReply ? "pl-2" : ""}`}>
        {c.author.avatarUrl && (
            <Image
                src={c.author.avatarUrl}
                alt={c.author.userName}
                width={24}
                height={24}
                className="rounded-full object-cover w-6 h-6 flex-shrink-0 mt-0.5"
            />
        )}
        <div className="flex-1 min-w-0">

            {isReply && c.replyToComment && (
                <div className="bg-gray-50 border-l-2 border-gray-300 rounded-r px-2 py-1 mb-1.5">
                    <p className="text-[10px] text-gray-400 truncate">
                        <span className="font-semibold text-gray-500">
                            {c.replyToComment.author.userName}
                        </span>
                        {" · "}
                        {c.replyToComment.content}
                    </p>
                </div>
            )}

            <p className="text-xs">
                <span className="font-semibold text-gray-900 mr-1">{c.author.userName}</span>
                {isReply && c.replyToUser && (
                    <span className="text-[#FE3643] mr-1">@{c.replyToUser.userName}</span>
                )}
                <span className="text-gray-700">{c.content}</span>
            </p>

            <div className="flex items-center gap-3 mt-0.5">
                <span className="text-[10px] text-gray-400">
                    {formatDistanceToNow(new Date(c.createdAt))}
                </span>
                <button
                    type="button"
                    onClick={() =>
                        onReply({
                            parentId: rootId ?? c.id,
                            targetCommentId: c.id,
                            userName: c.author.userName,
                            userId: c.author.id,
                            content: c.content,
                        })
                    }
                    className="text-[10px] font-semibold text-gray-400 hover:text-[#FE3643] transition-colors"
                >
                    Reply
                </button>

                <button
                    type="button"
                    onClick={() => onToggleLike?.(c.id)}
                    className="flex items-center gap-0.5 group"
                    aria-label={c.likedByMe ? "Unlike comment" : "Like comment"}
                >
                    <Heart
                        className={`w-3 h-3 transition-all duration-200 ${c.likedByMe
                            ? "fill-[#FE3643] text-[#FE3643] scale-110"
                            : "text-gray-400 group-hover:text-[#FE3643]"
                            }`}
                    />
                    {(c.likesCount ?? 0) > 0 && (
                        <span
                            className={`text-[10px] font-semibold ${c.likedByMe ? "text-[#FE3643]" : "text-gray-400"
                                }`}
                        >
                            {c.likesCount}
                        </span>
                    )}
                </button>
            </div>
        </div>
    </div>
);
