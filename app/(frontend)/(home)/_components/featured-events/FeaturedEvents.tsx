import { Suspense } from "react";
import { connection } from "next/server";
import { EventService } from "@/lib/service/EventService";
import EventCard from "../../../events/_components/EventCard";
import StandardButton from "../../../_components/StandardButton";
import { EventListSkeleton } from "../../../_components/skeletons/EventCardSkeleton";
import FadeIn from "../../../_components/FadeIn";

async function FeaturedEventList() {
    await connection();

    let events;
    try {
        events = await EventService.getFeaturedEvents(3);
    } catch (error) {
        console.error(error);
        return (
            <p className="placeholder-text text-white/60">
                Couldn&apos;t load events right now. Please try again shortly.
            </p>
        );
    }

    return (
        <div className="events-wrapper">
            {events.length ? (
                events.map((event, index) => (
                    <FadeIn key={event.id} delay={(index % 3) * 0.16}>
                        <EventCard event={event} />
                    </FadeIn>
                ))
            ) : (
                <p className="placeholder-text">
                    No featured events for now. Stay tuned!
                </p>
            )}
        </div>
    );
}

export default function FeaturedEvents() {
    return (
        <section className="home-b">
            <div className="home-b-top flex-wrap gap-x-4 gap-y-3">
                <h2 className="section-title">Featured Events</h2>
                <StandardButton
                    title="Explore Events."
                    color="grey"
                    link="/events"
                />
            </div>
            <Suspense fallback={<EventListSkeleton count={3} />}>
                <FeaturedEventList />
            </Suspense>
        </section>
    );
}
