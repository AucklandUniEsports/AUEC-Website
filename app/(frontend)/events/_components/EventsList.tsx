import { connection } from "next/server";
import { EventService } from "@/lib/service/EventService";
import EventClient from "./EventClient";

// Fetches live events. Render inside <Suspense> with a skeleton fallback.
export default async function EventsList() {
    await connection();

    let events;
    try {
        events = await EventService.getEvents();
    } catch (error) {
        console.error(error);
        return (
            <p className="text-white/60">
                Couldn&apos;t load events right now. Please try again shortly.
            </p>
        );
    }

    return <EventClient events={events} />;
}
