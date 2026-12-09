export const CardSkeleton = () => (
    <div className="bg-[#181818] rounded-xl overflow-hidden border border-white/5 animate-pulse flex flex-col h-full">
        <div className="w-full aspect-[2/3] bg-white/5" />
        <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
            <div className="h-4 bg-white/10 rounded w-3/4" />
            <div className="flex justify-between items-center">
                <div className="h-3 bg-white/5 rounded w-1/4" />
                <div className="h-3 bg-white/5 rounded w-1/4" />
            </div>
        </div>
    </div>
);

export const GridSkeleton = ({ count = 10 }) => (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {Array.from({ length: count }).map((_, i) => (
            <CardSkeleton key={i} />
        ))}
    </div>
);

export const CarouselSkeleton = ({ count = 6 }) => (
    <div className="flex gap-4 overflow-hidden py-2">
        {Array.from({ length: count }).map((_, i) => (
            <div key={i} className="w-[180px] sm:w-[200px] shrink-0">
                <CardSkeleton />
            </div>
        ))}
    </div>
);

export const HeroSkeleton = () => (
    <div className="relative w-full h-[70vh] min-h-[500px] max-h-[750px] bg-[#121212] animate-pulse">
        <div className="absolute inset-0 bg-gradient-to-t from-[#090909] via-[#090909]/60 to-transparent" />
        <div className="absolute bottom-16 left-6 md:left-14 max-w-2xl space-y-4">
            <div className="h-10 bg-white/10 rounded w-3/4" />
            <div className="h-4 bg-white/5 rounded w-full" />
            <div className="h-4 bg-white/5 rounded w-5/6" />
            <div className="flex gap-4 pt-4">
                <div className="h-11 bg-white/10 rounded-full w-36" />
                <div className="h-11 bg-white/5 rounded-full w-36" />
            </div>
        </div>
    </div>
);

