import { Suspense } from "react";
import PageHero from "../_components/PageHero";
import FadeIn from "../_components/FadeIn";
import PhotoSlider from "../_components/PhotoSlider";
import SponsorList from "../_components/SponsorList";
import StandardButton from "../_components/StandardButton";
import { SponsorListSkeleton } from "../_components/skeletons/SponsorCardSkeleton";
import { eventPhotos } from "./photos";

export default function Sponsors() {
    return (
        <div className="flex flex-col gap-24 pb-24 max-[950px]:gap-16 max-[950px]:pb-16">
            <PageHero
                title="Sponsorships."
                subtitle="Be part of AUEC's 2026 journey. Sponsoring us puts your brand in front of a diverse, engaged audience while helping grow the next generation of New Zealand esports."
                backgroundImage="/purple_lawson.webp"
            />

            <section className="-mt-16 max-[950px]:-mt-8">
                <PhotoSlider
                    photos={eventPhotos}
                    className="h-[30vh] md:h-[45vh]"
                />
            </section>

            <section className="flex flex-col items-center gap-8 px-16 text-center max-[950px]:px-8">
                <FadeIn>
                    <h2 className="font-syne text-[clamp(32px,3.5vw,64px)] leading-[1.1] scale-y-80 font-bold tracking-wider text-white uppercase">
                        Why work with us?
                    </h2>
                </FadeIn>

                <FadeIn delay={0.2}>
                    <p className="font-syne max-w-190 text-[clamp(16px,1.2vw,20px)] leading-[1.6] font-normal text-white/85">
                        Our events draw everyone from casual players to
                        industry professionals. Sponsors get brand exposure
                        across our broadcasts and socials, hands-on product
                        placement at events, and access to students from every
                        faculty. That makes us a strong recruiting channel as
                        well as an advertising one.
                    </p>
                </FadeIn>

                <FadeIn delay={0.4}>
                    <StandardButton
                        title="Learn More."
                        color="lime"
                        link="/AUEC-2026-Sponsorship-Deck.pdf"
                        external
                    />
                </FadeIn>
            </section>

            <section className="flex flex-col items-center gap-10 px-16 max-[950px]:px-8">
                <FadeIn>
                    <h2 className="font-syne text-center text-[clamp(28px,3vw,52px)] leading-[1.1] font-medium tracking-wider text-white uppercase">
                        Our 2026 Community Partners
                    </h2>
                </FadeIn>

                <div className="w-full">
                    <Suspense fallback={<SponsorListSkeleton />}>
                        <FadeIn>
                            <SponsorList />
                        </FadeIn>
                    </Suspense>
                </div>
            </section>
        </div>
    );
}
