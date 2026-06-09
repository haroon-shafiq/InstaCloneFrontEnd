import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { createLike, deleteLike, getLikes } from "@/services/Like";
import { LikeResult } from "@/types/Like";

export const useLike = (postId: string) => {
    const { data: session } = useSession();
    const [liked, setLiked] = useState(false);
    const [likes, setLikes] = useState<LikeResult[]>([]);

    useEffect(() => {
        const fetchLikes = async () => {
            const res = await getLikes();
            const allLikes: LikeResult[] = res.data || [];
            const postLikes = allLikes.filter((l) => l.classId === postId);
            setLikes(postLikes);
            const alreadyLiked = postLikes.some((l) => l.userId === session?.user?.id);
            setLiked(alreadyLiked);
        };

        if (session?.user?.id) {
            fetchLikes();
        }
    }, [postId, session?.user?.id]);

    const toggleLike = async () => {
        if (!liked) {
            try {
                const result = await createLike(postId, "Post");
                setLikes((prev) => [...prev, result.data]);
                setLiked(true);
            } catch {
                console.error("Like failed");
            }
        } else {
            try {
                await deleteLike(postId);
                setLikes((prev) => prev.filter((l) => l.userId !== session?.user?.id));
                setLiked(false);
            } catch {
                console.error("Unlike failed");
            }
        }
    };

    return { liked, likes, toggleLike };
};
