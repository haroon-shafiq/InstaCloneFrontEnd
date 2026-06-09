export const Skeleton = () => {
    return (
        <div className="space-y-3">
            {[...Array(6)].map((_, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-2xl border border-gray-100">
                    <div className="w-12 h-12 rounded-full bg-gray-100 animate-pulse flex-shrink-0" />
                    <div className="flex-1 space-y-2">
                        <div className="h-3.5 bg-gray-100 animate-pulse rounded-full w-32" />
                        <div className="h-3 bg-gray-100 animate-pulse rounded-full w-48" />
                    </div>
                </div>
            ))}
        </div>
    )
}