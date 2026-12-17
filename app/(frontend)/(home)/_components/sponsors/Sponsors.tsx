import { Suspense } from "react";
import SponsorList from "../../../_components/SponsorList";
import StandardButton from "../../../_components/StandardButton";
import { SponsorListSkeleton } from "../../../_components/skeletons/SponsorCardSkeleton";
import FadeIn from "../../../_components/FadeIn";

export default function SponsorsSection() {
    return (
        <section className="home-b pb-24! md:pb-32!">
            <div className="home-b-top flex-wrap gap-x-4 gap-y-3">
                <h2 className="section-title">Community Partners</h2>
                <StandardButton
                    title="About Sponsorships."
                    color="grey"
                    link="/sponsors"
                />
            </div>
            <Suspense fallback={<SponsorListSkeleton />}>
                <FadeIn>
                    <SponsorList />
                </FadeIn>
            </Suspense>
        </section>
    );
}
