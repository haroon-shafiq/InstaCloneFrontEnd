"use client";
import { useState, useRef, useEffect, useContext } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { CreatePostSchemaType, CreatePostSchema } from "@/lib/validations/FormSchema";
import { ImagePlus, AlignLeft, Send, Grid3X3 } from 'lucide-react';
import Image from "next/image";
import { toast } from "sonner";
import { createPost, getUserPost } from "@/services/Post";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { getFollowers, getFollowings } from "@/services/Follow";
import { Skeleton } from "@/ui/Skeleton";
import { Post } from "@/types/Post";
import { FollowUser } from "@/types/Follow";
import { FollowContext } from "@/context/FollowContext";
import { MAX_FILE_SIZE } from "@/constants/Enums";

export const Profile = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [isFetching, setIsFetching] = useState(true);
    const [posts, setPosts] = useState<Post[]>([]);
    const [postPreview, setPostPreview] = useState<string | null>(null);
    const [postFile, setPostFile] = useState<File | null>(null);
    // const [followers, setFollowers] = useState<FollowUser[]>([]);
    // const [followings, setFollowings] = useState<FollowUser[]>([]);
    const { data: session } = useSession();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const router = useRouter();
    const { followers, followings } = useContext(FollowContext);

    const { handleSubmit, register, reset, formState: { errors } } = useForm<CreatePostSchemaType>({
        resolver: yupResolver(CreatePostSchema),
        mode: "onChange",
    });

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                setIsFetching(true);

                const response = await getUserPost();
                setPosts(response.data || []);

            } catch (error) {
                toast.error("Failed to load posts");
            } finally {
                setIsFetching(false);
            }
        };
        fetchPosts();
    }, []);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            if (file.size > MAX_FILE_SIZE) {
                toast.error("File size must be less than 5MB");
                return;
            }
            setPostFile(file);
            const reader = new FileReader();
            console.log("Reader in handleImage", reader);
            reader.onloadend = () => setPostPreview(reader.result as string);
            console.log("Reader===?", reader.result)
            reader.readAsDataURL(file);
        }
    };
    const onSubmit: SubmitHandler<CreatePostSchemaType> = async (data) => {
        if (!postFile) {
            toast.error("Please select an image for your post");
            return;
        }
        try {
            setIsLoading(true);
            const formData = new FormData();
            formData.append("description", data.description);
            console.log("Posr file===>>>", postFile)
            formData.append("imageUrl", postFile);
            const response = await createPost(formData);
            toast.success("Post uploaded successfully!");
            setPosts((prev) => [response.data, ...prev]);
            setPostPreview(null);
            setPostFile(null);
            reset();
        } catch (error) {
            toast.error("An error occurred while uploading your post");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <section className="w-full min-h-screen">

            <div className="w-full border-b border-gray-100">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
                    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8">
                        <div className="flex-1 text-center sm:text-left space-y-3">
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
                                    {session?.user?.name}
                                </h1>
                                <p className="text-sm text-gray-400 mt-0.5">{session?.user?.email}</p>
                            </div>


                            <div className="flex items-center justify-center sm:justify-start gap-8 pt-1">
                                <div className="text-center">
                                    <p className="text-lg font-bold text-gray-900">{posts.length}</p>
                                    <p className="text-xs text-gray-400 uppercase tracking-wide">Posts</p>
                                </div>
                                <button
                                    className="text-center hover:opacity-70 transition-opacity"
                                    onClick={() => router.push(`profile/followers`)}
                                >
                                    <p className="text-lg font-bold text-gray-900">
                                        {followers.length}
                                    </p>
                                    <p className="text-xs text-gray-400 uppercase tracking-wide">Followers</p>
                                </button>
                                <button
                                    className="text-center hover:opacity-70 transition-opacity"
                                    onClick={() => router.push(`profile/followings`)}
                                >
                                    <p className="text-lg font-bold text-gray-900">       {followings.length}</p>
                                    <p className="text-xs text-gray-400 uppercase tracking-wide">Following</p>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">


                    <div className="lg:sticky lg:top-6 border border-gray-100">
                        <div className="px-5 py-4 border-b border-gray-50">
                            <h2 className="text-base font-semibold text-gray-900">New Post</h2>
                        </div>
                        <form onSubmit={handleSubmit(onSubmit)} className="p-5 space-y-4">
                            <div>
                                <input
                                    type="file"
                                    accept="image/*"
                                    ref={fileInputRef}
                                    onChange={handleImageChange}
                                    className="hidden"
                                />
                                <button
                                    type="button"
                                    disabled={isLoading}
                                    onClick={() => fileInputRef.current?.click()}
                                    className="relative w-full h-48 rounded-xl overflow-hidden bg-gray-50 border-2 border-dashed border-gray-200 hover:border-[#FE3643] hover:bg-red-50/30 transition-all group"
                                >
                                    {postPreview ? (
                                        <>
                                            <Image src={postPreview} alt="Preview" fill className="object-cover" sizes="300px" />
                                            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                <p className="text-white text-xs font-medium">Change photo</p>
                                            </div>
                                        </>
                                    ) : (
                                        <div className="flex flex-col items-center justify-center h-full gap-2">
                                            <div className="w-12 h-12 rounded-full bg-gray-100 group-hover:bg-red-100 transition-colors flex items-center justify-center">
                                                <ImagePlus className="w-5 h-5 text-gray-400 group-hover:text-[#FE3643] transition-colors" />
                                            </div>
                                            <p className="text-xs text-gray-400 group-hover:text-[#FE3643] font-medium transition-colors">
                                                Click to upload photo
                                            </p>
                                            <p className="text-[10px] text-gray-300">PNG, JPG, WEBP</p>
                                        </div>
                                    )}
                                </button>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-medium text-gray-500 flex items-center gap-1.5 uppercase tracking-wide">
                                    <AlignLeft className="w-3.5 h-3.5" /> Caption
                                </label>
                                <textarea
                                    disabled={isLoading}
                                    placeholder="What's on your mind?"
                                    {...register("description")}
                                    rows={3}
                                    className="w-full px-3.5 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl placeholder-gray-300 focus:outline-none focus:border-[#FE3643] focus:bg-white disabled:opacity-50 resize-none transition-all"
                                />
                                {errors.description && (
                                    <p className="text-red-500 text-xs">{errors.description.message}</p>
                                )}
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading || !postFile}
                                className="w-full flex items-center justify-center gap-2 bg-[#FE3643] hover:bg-[#e62e3a] text-white text-sm font-semibold rounded-xl px-4 py-3 transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-sm shadow-red-200 hover:shadow-md hover:shadow-red-200"
                            >
                                {isLoading ? (
                                    <>
                                        <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                                        </svg>
                                        Uploading...
                                    </>
                                ) : (
                                    <>
                                        <Send className="w-4 h-4" /> Share Post
                                    </>
                                )}
                            </button>
                        </form>
                    </div>


                    <div className="lg:col-span-1 space-y-4 lg:h-[70vh] lg:overflow-y-auto" >
                        <div className="flex items-center justify-between">
                            <h2 className="text-base font-semibold text-gray-900">Your Posts</h2>
                            <span className="text-xs text-gray-400 bg-gray-100 px-2.5 py-1 rounded-full">
                                {posts.length} {posts.length === 1 ? "post" : "posts"}
                            </span>
                        </div>

                        {isFetching ? (
                            <div className="grid grid-cols-2 gap-3">
                                <Skeleton />
                            </div>
                        ) : posts.length === 0 ? (
                            <div className="border border-gray-100 rounded-2xl p-12 text-center">
                                <div className="w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center mx-auto mb-4">
                                    <Grid3X3 className="w-7 h-7 text-gray-300" />
                                </div>
                                <p className="text-gray-500 font-medium text-sm">No posts yet</p>
                                <p className="text-gray-300 text-xs mt-1">Share your first photo!</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-2 gap-3">
                                {posts.map((post) => (
                                    <div
                                        key={post.id}
                                        className="group relative aspect-square rounded-xl overflow-hidden bg-gray-100 shadow-sm hover:shadow-md transition-all"
                                    >
                                        <Image
                                            src={post.imageUrl}
                                            alt={post.description}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                                            sizes="(max-width: 640px) 50vw, 200px"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                                            <p className="text-white text-xs line-clamp-2 font-medium leading-snug">
                                                {post.description}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>


                </div>
            </div>
        </section>
    );
};

