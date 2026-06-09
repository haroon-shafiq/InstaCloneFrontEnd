'use client'
import { Heart } from "lucide-react";

interface LikeButtonProps {
    liked: boolean;
    onToggle: () => void;
}

export const LikeButton = ({ liked, onToggle }: LikeButtonProps) => {
    return (
        <button
            onClick={onToggle}
            className="p-2 rounded-full hover:bg-red-50 transition-colors group"
            aria-label={liked ? "Unlike" : "Like"}
        >
            <Heart
                className={`w-6 h-6 transition-all duration-200 ${liked
                    ? "fill-[#FE3643] text-[#FE3643] scale-110"
                    : "text-gray-600 group-hover:text-[#FE3643]"
                    }`}
            />
        </button>
    );
};
