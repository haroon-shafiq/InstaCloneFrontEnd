'use client'
import { PostCardProps } from "@/types/Post";
import { formatDistanceToNow } from "date-fns";
import { ImageOff, MessageCircle } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { useLike } from "@/dashboard/likes/useLike";
import { LikeButton } from "@/dashboard/likes/LikeButton";
import { CommentSection } from "@/dashboard/comments/CommentSection";

export const PostCard = ({ post }: PostCardProps) => {
    const [showComments, setShowComments] = useState(false);
    const { liked, likes, toggleLike } = useLike(post.id);

    return (
        <section className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between px-4 py-3">
                <div className="flex items-center gap-3">
                    {post.author.avatarUrl && (
                        <Image
                            src={post.author.avatarUrl}
                            alt={post.author.userName}
                            width={40}
                            height={40}
                            className="rounded-full object-cover w-10 h-10"
                        />
                    )}
                    <div>
                        <p className="text-sm font-semibold text-gray-900">{post.author.userName}</p>
                        <p className="text-xs text-gray-400">
                            {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
                        </p>
                    </div>
                </div>
            </div>

            <div className="relative w-full aspect-square bg-gray-50">
                {post.imageUrl ? (
                    <Image
                        src={post.imageUrl}
                        alt={post.description}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 100vw, 600px"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center">
                        <ImageOff className="w-12 h-12 text-gray-300" />
                    </div>
                )}
            </div>

            <div className="flex items-center gap-1 px-2 pt-2">
                <LikeButton liked={liked} onToggle={toggleLike} />
                <button
                    onClick={() => setShowComments((p) => !p)}
                    className="p-2 rounded-full hover:bg-gray-100 transition-colors group"
                    aria-label="Comment"
                >
                    <MessageCircle
                        className={`w-6 h-6 transition-colors ${showComments ? "text-[#FE3643]" : "text-gray-600 group-hover:text-[#FE3643]"
                            }`}
                    />
                </button>
            </div>

            <div className="px-4 pb-1 space-y-0.5">
                <p className="text-sm font-semibold text-gray-900">
                    {likes.length} {likes.length === 1 ? "like" : "likes"}
                </p>
                {likes.length > 0 && (
                    <p className="text-xs text-gray-400">
                        Liked by{" "}
                        <span className="font-semibold text-gray-700">
                            {likes[likes.length - 1].user?.userName}
                        </span>
                        {likes.length > 1 && ` and ${likes.length - 1} others`}
                    </p>
                )}
            </div>
            {post.description && (
                <div className="px-4 pb-2">
                    <span className="text-sm font-semibold text-gray-900 mr-1.5">
                        {post.author.userName}
                    </span>
                    <span className="text-sm text-gray-700">{post.description}</span>
                </div>
            )}

            {showComments && <CommentSection postId={post.id} />}

        </section>
    );
};