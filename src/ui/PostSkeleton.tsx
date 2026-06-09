export const PostSkeleton = () => (
    <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden animate-pulse">
        <div className="flex items-center gap-3 px-4 py-3">
            <div className="w-10 h-10 rounded-full bg-gray-100" />
            <div className="space-y-1.5 flex-1">
                <div className="h-3 bg-gray-100 rounded-full w-24" />
                <div className="h-2.5 bg-gray-100 rounded-full w-16" />
            </div>
        </div>
        <div className="aspect-square bg-gray-100 w-full" />
        <div className="px-4 pt-3 pb-4 space-y-2">
            <div className="h-3 bg-gray-100 rounded-full w-16" />
            <div className="h-3 bg-gray-100 rounded-full w-48" />
            <div className="h-3 bg-gray-100 rounded-full w-32" />
        </div>
    </div>
);