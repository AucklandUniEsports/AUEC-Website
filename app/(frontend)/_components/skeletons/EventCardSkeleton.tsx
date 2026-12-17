import Skeleton from "./Skeleton";

// Same box as EventCard (.event-card) so nothing moves when data arrives.
export function EventCardSkeleton() {
    return (
        <div className="event-card cursor-default!" data-skeleton-card>
            <div className="event-card-top">
                <Skeleton className="h-8.5 w-28 bg-[#333]" />
                <Skeleton className="h-3.5 w-20 bg-[#333]" />
            </div>
            <Skeleton className="aspect-video w-full bg-[#333]" />
            <Skeleton className="mt-3 h-3.5 w-3/4 bg-[#333]" />
            <Skeleton className="mt-2.5 h-5 w-1/2 bg-[#333]" />
        </div>
    );
}

export function EventListSkeleton({ count = 3 }: { count?: number }) {
    return (
        <div className="events-wrapper" role="status" aria-label="Loading events">
            {Array.from({ length: count }, (_, i) => (
                <EventCardSkeleton key={i} />
            ))}
        </div>
    );
}

export function EventSearchSkeleton() {
    return <Skeleton className="h-12 w-full" />;
}
