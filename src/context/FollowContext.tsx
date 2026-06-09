'use client';
import { getFollowers, getFollowings } from "@/services/Follow";
import { FollowContextType, FollowProviderProps, FollowUser } from "@/types/Follow";
import { useSession } from "next-auth/react";
import { createContext, useEffect, useState } from "react";

export const FollowContext = createContext<FollowContextType | null>(null);

export const FollowProvider = ({ children }: FollowProviderProps) => {
    const { data: session } = useSession()

    const [followers, setFollowers] = useState<FollowUser[]>([]);
    const [followings, setFollowings] = useState<FollowUser[]>([]);
    const [isFollowLoading, setIsFollowLoading] = useState(true);

    const fetchFollowers = async () => {
        try {
            const response = await getFollowers();
            console.log("Response of Followers", response);
            setFollowers(response.data || []);
        } catch (error) {
            console.error("Error fetching followers:", error);
        }
    };

    const fetchFollowings = async () => {
        try {
            const response = await getFollowings();
            console.log("Response of Followings", response);
            setFollowings(response.data || []);
        } catch (error) {
            console.error("Error fetching followings:", error);
        }
    };

    useEffect(() => {
        const loadFollowData = async () => {
            setIsFollowLoading(true);
            await Promise.all([fetchFollowers(), fetchFollowings()]);
            setIsFollowLoading(false);
        };

        if (session?.user) {
            loadFollowData();
        } else {
            setIsFollowLoading(false);
        }

    }, [session]);

    return (
        <FollowContext.Provider value={{ followers, setFollowers, followings, setFollowings, isFollowLoading, fetchFollowers, fetchFollowings }}>
            {children}
        </FollowContext.Provider>
    );
};

