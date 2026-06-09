'use client'
import { useEffect, useState } from "react"
import { getAllPost } from "@/services/Post"
import { ImageOff } from "lucide-react"
import { PostSkeleton } from "@/ui/PostSkeleton"
import { PostCard } from "./PostCard"
import { Post } from "@/types/Post"

export const Home = () => {
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                setLoading(true);
                const response = await getAllPost();
                setPosts(response.data || []);
            } catch (error) {
                console.error('Error fetching posts:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchPosts();
    }, []);

    return (
        <section className="w-full min-h-screen bg-white ">
            <div className="w-full border-b border-gray-100 sticky top-0 bg-white/90 backdrop-blur-sm z-10">
                <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
                    <h1 className="text-xl font-bold text-gray-900 tracking-tight">
                        Insta<span className="text-[#FE3643]"> Posts</span>
                    </h1>
                </div>
            </div>
            <div className="max-w-xl mx-auto px-4 py-6 space-y-6">
                {loading ? (
                    <>
                        <PostSkeleton />
                        <PostSkeleton />
                        <PostSkeleton />
                    </>
                ) : posts.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-32 text-center">
                        <div className="w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center mb-4">
                            <ImageOff className="w-7 h-7 text-gray-300" />
                        </div>
                        <p className="text-gray-500 font-medium text-sm">No posts yet</p>
                        <p className="text-gray-300 text-xs mt-1">Follow people to see their posts here.</p>
                    </div>
                ) : (
                    posts.map((post) => (
                        <PostCard key={post.id} post={post} />
                    ))
                )}
            </div>
        </section>
    );
};