import { LayoutDashboard, User, User2 } from "lucide-react";

export const ROUTES = {
    API_ROUTES: {
        REGISTER: "/api/v1/auth/register",
        LOGIN: "/api/v1/auth/login",
        OAUTH_PROVIDER: "/api/v1/auth/provider",
        CREATE_POST: "/api/v1/posts",
        GET_USER_POST: "/api/v1/posts",
        GET_ALL_USERS: "/api/v1/users",
        FOLLOW_USER: "/api/v1/follow",
        GET_FOLLOWINGS: "/api/v1/follow/followings",
        GET_FOLLOWERS: "/api/v1/follow/followers",
        GET_ALL_POST: "/api/v1/posts/getall",
        CREATE_LIKE: "/api/v1/likes",
        DELETE_LIKE: "/api/v1/likes",
        GET_LIKE: "/api/v1/likes",
        CREATE_COMMENT: "/api/v1/comments",
        GET_COMMENTS_BY_POST_ID: "/api/v1/comments",
        GET_REPLIES_BY_PARENT_ID: (parentId: string) => `/api/v1/comments/${parentId}/replies`
    },
    ui: {
        AUTH: {
            LOGIN: "/signin",
            REGISTER: "/signup",
        },
        NAV_ITEMS: [
            { label: "Home", href: "/home", icon: LayoutDashboard },
            // { label: "Posts", href: "/posts", icon: FolderKanban },
            { label: "Profile", href: "/profile", icon: User2 },
            { label: "Users", href: "/users", icon: User }
        ]
    }

}