import Skeleton from "./Skeleton";

export function SponsorListSkeleton({ count = 6 }: { count?: number }) {
    return (
        <div className="sponsor-wrapper w-full" role="status" aria-label="Loading sponsors">
            {Array.from({ length: count }, (_, i) => (
                <div key={i} className="sponsor-card" data-skeleton-card>
                    <Skeleton className="h-16 w-[180px] bg-[#333]" />
                </div>
            ))}
        </div>
    );
}
