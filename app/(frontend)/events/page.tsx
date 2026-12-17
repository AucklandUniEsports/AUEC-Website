import { Suspense } from "react";
import PageHero from "../_components/PageHero";
import EventsList from "./_components/EventsList";
import {
    EventListSkeleton,
    EventSearchSkeleton,
} from "../_components/skeletons/EventCardSkeleton";

export default function Events() {
    return (
        <>
            <PageHero
                title="Events."
                subtitle="AUEC hosts tournaments, social nights, and collaborations with other clubs throughout the semester. Browse what's coming up and see what we've been up to."
                backgroundImage="/auec-banner.webp"
            />
            <section className="events pt-12! max-[950px]:pt-12!">
                <div className="home-b-top">
                    <h2 className="section-title">Explore Events</h2>
                </div>
                <Suspense
                    fallback={
                        <>
                            <EventSearchSkeleton />
                            <EventListSkeleton count={6} />
                        </>
                    }
                >
                    <EventsList />
                </Suspense>
            </section>
        </>
    );
}
