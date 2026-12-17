import { Suspense } from "react";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import { BackgroundImage } from "./_components/BackgroundImage";
import { CountdownTimer } from "./_components/CountdownTimer";
import Skeleton from "../_components/skeletons/Skeleton";

const TARGET_DATE = new Date(Date.UTC(2026, 5, 15, 0, 0, 0));

// Reads the current time, so it runs per request behind the background shell.
async function Countdown() {
    await connection();

    if (Date.now() >= TARGET_DATE.getTime()) {
        redirect("/merch");
    }

    return <CountdownTimer targetDate={TARGET_DATE} />;
}

export default function CountdownPage() {
    return (
        <div className="relative h-dvh w-full overflow-hidden">
            <BackgroundImage />
            <div className="absolute inset-0 flex items-center justify-center">
                <Suspense
                    fallback={<Skeleton className="h-16 w-72 sm:h-24 sm:w-md lg:h-32 lg:w-xl" />}
                >
                    <Countdown />
                </Suspense>
            </div>
        </div>
    );
}
