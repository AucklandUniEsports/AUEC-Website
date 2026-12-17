import Image from "../../../_components/skeletons/SkeletonImage";
import StandardButton from "../../../_components/StandardButton";
import FadeIn from "../../../_components/FadeIn";

export default function TeamSection() {
    return (
        <section className="relative flex h-[80svh] overflow-hidden pt-[43svh] pr-16 pl-8 md:items-center md:justify-center md:p-0">
            <Image
                src="/DSC00858.webp"
                alt=""
                fill
                sizes="100vw"
                className="object-cover object-[center_45%]"
            />

            <div className="absolute inset-0 bg-linear-to-b from-dark-purple to-black opacity-20" />

            <FadeIn
                variant="in"
                triggerAt="0%"
                className="pointer-events-none absolute top-1/2 left-[-20vw] w-[260vw] max-w-none -translate-y-1/2 md:left-1/2 md:w-[95%] md:-translate-x-1/2"
            >
                <Image
                    src="/auec-outline.svg"
                    alt=""
                    width={837}
                    height={234}
                    className="h-auto w-full select-none opacity-30"
                />
            </FadeIn>

            <div className="relative flex flex-col items-start gap-4 md:max-w-180 md:items-center md:gap-5 md:text-center">
                <FadeIn
                    as="h2"
                    triggerAt="35%"
                    className="font-syne scale-y-80 text-[36px] font-medium leading-[0.9] text-white md:text-[72px] md:leading-[1.3]"
                >
                    MEET THE TEAM.
                </FadeIn>

                <FadeIn
                    as="p"
                    delay={0.15}
                    triggerAt="35%"
                    className="max-w-137.5 font-syne text-[13px] leading-[1.05] tracking-[0.9px] text-[#cfced2] md:text-[20px] md:leading-normal md:tracking-[0.7px]"
                >
                    The execs, game reps, broadcast crew and volunteers who keep
                    AUEC running. Built by students, for students. Meet the
                    people behind the matches.
                </FadeIn>

                <FadeIn delay={0.3} triggerAt="35%">
                    <StandardButton
                        title="Learn More."
                        color="lime"
                        link="/team"
                    />
                </FadeIn>
            </div>
        </section>
    );
}
