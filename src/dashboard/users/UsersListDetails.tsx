"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowLeft, Users, UserCheck } from "lucide-react";
import { Skeleton } from "@/ui/Skeleton";
import { FollowContext } from "@/context/FollowContext";
import { useContext } from "react";

export const UsersListDetails = ({ id }: { id: string }) => {
    const router = useRouter();
    const { followers, followings, isFollowLoading } = useContext(FollowContext);
    const isFollowers = id === "followers";
    const data = isFollowers ? followers : followings;
    console.log("Data===>>", data);
    console.log("followings>>>", followings);
    console.log("followers>>>", followers);

    return (
        <section className="w-full min-h-screen bg-white">
            <div className="w-full border-b border-gray-100">
                <div className="max-w-2xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-4">
                    <button
                        onClick={() => router.back()}
                        className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                        aria-label="Go back"
                    >
                        <ArrowLeft className="w-5 h-5 text-gray-600" />
                    </button>
                    <div className="flex items-center gap-2">
                        {isFollowers
                            ? <Users className="w-5 h-5 text-[#FE3643]" />
                            : <UserCheck className="w-5 h-5 text-[#FE3643]" />
                        }
                        <h1 className="text-lg font-bold text-gray-900 capitalize">{id}</h1>
                        {!isFollowLoading && (
                            <span className="text-xs text-gray-400 bg-gray-100 px-2.5 py-1 rounded-full ml-1">
                                {data.length}
                            </span>
                        )}
                    </div>
                </div>
            </div>
            <div className="max-w-2xl mx-auto px-4 sm:px-6 py-6">
                {isFollowLoading ? (
                    <Skeleton />
                ) : data.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-24 text-center">
                        <div className="w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center mb-4">
                            {isFollowers
                                ? <Users className="w-7 h-7 text-gray-300" />
                                : <UserCheck className="w-7 h-7 text-gray-300" />
                            }
                        </div>
                        <p className="text-gray-500 font-medium text-sm">
                            No {id} yet
                        </p>
                        <p className="text-gray-300 text-xs mt-1">
                            {isFollowers ? "Nobody is following you yet." : "You haven't followed anyone yet."}
                        </p>
                    </div>
                ) : (
                    <div className="space-y-2">
                        {data.map((item: any, index: number) => {
                            const targetUser = item.follower || item.following || item;
                            return (
                                <div
                                    key={targetUser.id || index}
                                    className="flex items-center gap-3 p-3 rounded-2xl border border-gray-100 hover:border-gray-200 hover:shadow-sm transition-all group"
                                >
                                    <div className="flex-shrink-0">
                                        {targetUser.avatarUrl ? (
                                            <Image
                                                src={targetUser.avatarUrl}
                                                alt={targetUser.userName || "User"}
                                                width={48}
                                                height={48}
                                                className="rounded-full object-cover w-12 h-12"
                                            />
                                        ) : (
                                            <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-sm font-bold text-gray-500">
                                                {targetUser.userName?.charAt(0).toUpperCase() || "?"}
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-semibold text-gray-900 truncate group-hover:text-[#FE3643] transition-colors">
                                            {targetUser.userName}
                                        </p>
                                        <p className="text-xs text-gray-400 truncate">{targetUser.email}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </section>
    );
};
