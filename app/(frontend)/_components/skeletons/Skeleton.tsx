// Base shimmer block. Everything in skeletons/ is built from this.
export default function Skeleton({ className = "" }: { className?: string }) {
    return (
        <div
            data-skeleton
            aria-hidden="true"
            className={`skeleton rounded-[5px] ${className}`}
        />
    );
}
