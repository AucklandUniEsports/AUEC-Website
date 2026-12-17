import { connection } from "next/server";
import { SponsorService } from "@/lib/service/SponsorService";
import SponsorCard from "./SponsorCard";

// Fetches live sponsors. Render inside <Suspense> with SponsorListSkeleton.
export default async function SponsorList({ className = "" }: { className?: string }) {
    await connection();

    let sponsors;
    try {
        sponsors = await SponsorService.getSponsors();
    } catch (error) {
        console.error(error);
        return <p className="text-white/60">Couldn&apos;t load our partners right now.</p>;
    }

    return (
        <div className={`sponsor-wrapper ${className}`}>
            {sponsors.map((sponsor) => (
                <SponsorCard
                    key={sponsor.id}
                    link={sponsor.link}
                    img={sponsor.thumbnailPath}
                />
            ))}
        </div>
    );
}
