import { Suspense } from "react";
import SponsorList from "../../../_components/SponsorList";
import StandardButton from "../../../_components/StandardButton";
import { SponsorListSkeleton } from "../../../_components/skeletons/SponsorCardSkeleton";

export default function SponsorsSection() {
    return (
        <section className="home-b pb-24! md:pb-32!">
            <div className="home-b-top">
                <h2 className="section-title">Community Partners</h2>
                <StandardButton
                    title="About Sponsorships."
                    color="grey"
                    link="/sponsors"
                />
            </div>
            <Suspense fallback={<SponsorListSkeleton />}>
                <SponsorList />
            </Suspense>
        </section>
    );
}
