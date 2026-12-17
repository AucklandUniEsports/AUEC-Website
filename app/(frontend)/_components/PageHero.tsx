import Image from "next/image";
import { ReactNode } from "react";
import FadeIn from "./FadeIn";

interface PageHeroProps {
    title: ReactNode;
    subtitle?: ReactNode;
    backgroundImage?: string;
    children?: ReactNode;
}

export default function PageHero({
    title,
    subtitle,
    backgroundImage = "/background.webp",
    children,
}: PageHeroProps) {
    return (
        <section
            className="relative isolate flex aspect-4096/1379 w-full flex-col justify-end gap-4 pt-30 px-16 pb-16 tracking-wider max-[950px]:aspect-auto max-[950px]:min-h-90 max-[950px]:px-8 max-[950px]:pt-32 max-[950px]:pb-10"
        >
            <Image
                src={backgroundImage}
                alt=""
                fill
                preload
                sizes="100vw"
                className="-z-10 object-cover object-center"
            />
            <div className="flex flex-col gap-4">
                <FadeIn>
                    <h1 className="origin-bottom scale-y-80 font-syne text-[clamp(24px,calc((100vw-64px)/9.6),48px)] sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-[0.95] font-bold tracking-normal text-white uppercase">
                        {title}
                    </h1>
                </FadeIn>
                {subtitle && (
                    <FadeIn delay={0.2}>
                        <p className="max-w-[50vw] font-syne text-[clamp(16px,1.3vw,26px)] leading-[1.2] font-normal tracking-normal text-white max-[950px]:max-w-full">
                            {subtitle}
                        </p>
                    </FadeIn>
                )}
            </div>
            {children}
        </section>
    );
}
