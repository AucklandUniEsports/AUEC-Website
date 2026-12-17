import Hero from "@/app/(frontend)/(home)/_components/hero/Hero";
import FeaturedEvents from "@/app/(frontend)/(home)/_components/featured-events/FeaturedEvents";
import About from "@/app/(frontend)/(home)/_components/meet-esports-club/MeetEsportsClub";
import Sponsors from "@/app/(frontend)/(home)/_components/sponsors/Sponsors";
import Team from "@/app/(frontend)/(home)/_components/meet-the-team/MeetTheTeam";

// The shell renders instantly; events and sponsors stream in behind skeletons.
export default function Home() {
    return (
        <>
            <Hero />
            <FeaturedEvents />
            <div className="divider"></div>
            <About />
            <div className="divider"></div>
            <Team />
            <div className="divider"></div>
            <Sponsors />
        </>
    );
}
