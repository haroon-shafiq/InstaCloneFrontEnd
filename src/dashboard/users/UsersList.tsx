"use client";
import { useState, useEffect, useContext } from "react";
import { toast } from "sonner";
import Image from "next/image";
import { Users, UserPlus, Check } from "lucide-react";
import { getAllUsers } from "@/services/User";
import { followUser, unfollowUser } from "@/services/Follow";
import { Skeleton } from "@/ui/Skeleton";
import { User } from "@/types/User";
import { FollowContext } from "@/context/FollowContext";

export const UserList = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [isFetching, setIsFetching] = useState(true);

    const { followings, setFollowings } = useContext(FollowContext);

    const followedUserIds = new Set<string>(
        (followings || []).map((f: any) => f.id)
    );
    useEffect(() => {
        const fetchUsers = async () => {
            try {
                setIsFetching(true);
                const usersRes = await getAllUsers();
                setUsers(usersRes?.data || []);
            } catch (error) {
                toast.error("Failed to load users");
            } finally {
                setIsFetching(false);
            }
        };
        fetchUsers();
    }, []);

    const handleFollowClick = async (userId: string) => {
        const userToFollow = users.find((u) => u.id === userId);
        setFollowings((prev: any) => [...prev, userToFollow]);

        try {
            await followUser(userId);
            toast.success("Followed successfully!");
        } catch (error: any) {
            setFollowings((prev: any) => prev.filter((f: any) => f.id !== userId));
            toast.error(error?.response?.data?.message || "Failed to follow user");
        }
    };

    const handleUnfollow = async (userId: string) => {
        setFollowings((prev: any) => prev.filter((f: any) => f.id !== userId));
        try {
            await unfollowUser(userId);
            toast.success("Unfollowed successfully!");
        } catch (error: any) {
            setFollowings((prev: any) => [...prev, { id: userId }]);
            toast.error(error?.response?.data?.message || "Failed to unfollow");
        }
    };

    return (
        <section className="w-full min-h-screen">
            <div className="w-full bg-white border-b border-gray-100">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center">
                                <Users className="w-5 h-5 text-[#FE3643]" />
                            </div>
                            <div>
                                <h1 className="text-xl font-bold text-gray-900">Explore People</h1>
                                <p className="text-xs text-gray-400">{users.length} members</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
                {isFetching ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        <Skeleton />
                    </div>
                ) : users.length === 0 ? (
                    <div className="text-center py-20 bg-white border border-gray-100 rounded-2xl">
                        <Users className="w-8 h-8 text-gray-300 mx-auto mb-2" />
                        <p className="text-sm font-medium text-gray-500">No members available to follow</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {users.map((user) => {
                            const isFollowed = followedUserIds.has(user.id);

                            return (
                                <div
                                    key={user.id}
                                    className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-4"
                                >
                                    <div className="flex items-center justify-between gap-3">
                                        <div className="relative w-12 h-12 rounded-full bg-gray-700 flex items-center justify-center text-white text-sm font-bold shrink-0 overflow-hidden cursor-pointer">
                                            {user.avatarUrl ? (
                                                <Image
                                                    src={user.avatarUrl}
                                                    alt={user.userName}
                                                    fill
                                                    sizes="48px"
                                                    priority={true}
                                                    className="object-cover"
                                                />
                                            ) : (
                                                <span>{user.userName?.charAt(0).toUpperCase()}</span>
                                            )}
                                        </div>

                                        <div className="flex-1 min-w-0 cursor-pointer">
                                            <h2 className="text-sm font-bold text-gray-900 truncate hover:text-[#FE3643] transition-colors">
                                                {user.userName}
                                            </h2>
                                            <p className="text-xs text-gray-400 truncate">
                                                {user.email}
                                            </p>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => {
                                                if (isFollowed) {
                                                    handleUnfollow(user.id);
                                                } else {
                                                    handleFollowClick(user.id);
                                                }
                                            }}
                                            className={`group inline-flex items-center gap-1 justify-center w-24 py-1.5 rounded-xl text-xs font-semibold transition-all select-none shrink-0 border ${isFollowed
                                                ? "bg-gray-50 border-gray-200 text-gray-700 hover:bg-red-50 hover:border-red-200 hover:text-[#FE3643]"
                                                : "bg-[#FE3643] border-[#FE3643] text-white hover:bg-[#FE3643]/90 shadow-sm"
                                                }`}
                                        >
                                            {isFollowed ? (
                                                <>
                                                    <Check className="w-3.5 h-3.5 text-green-500" />
                                                    Following
                                                </>
                                            ) : (
                                                <>
                                                    <UserPlus className="w-3.5 h-3.5" />
                                                    Follow
                                                </>
                                            )}
                                        </button>
                                    </div>

                                    {isFollowed && (
                                        <button
                                            className="w-full py-1.5 rounded-xl text-xs font-semibold transition-all select-none shrink-0 border border-gray-200 text-gray-600 hover:bg-red-50 hover:border-red-200 hover:text-[#FE3643]"
                                            onClick={() => handleUnfollow(user.id)}
                                        >
                                            Unfollow
                                        </button>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </section>
    );
};