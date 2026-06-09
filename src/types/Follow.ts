import { followUser } from './../services/Follow';
export interface FollowUser {
    id: string;
    userName: string;
    email: string;
    avatarUrl?: string;
}

export interface FollowContextType {
    followers: FollowUser[];
    setFollowers: (followUsers: FollowUser[]) => void;
    followings: FollowUser[];
    setFollowings: (followUsers: FollowUser[]) => void;
    isFollowLoading: boolean;
    fetchFollowers: (userId: string) => Promise<void>;
    fetchFollowings: (userId: string) => Promise<void>;
}
export interface FollowProviderProps {
    children: React.ReactNode
}