"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

/**
 * next/image that shows a shimmer behind itself until it has loaded.
 * The image is never hidden, so it still renders without JavaScript.
 */
export default function SkeletonImage({
    className = "",
    alt,
    onLoad,
    onError,
    ...props
}: ImageProps) {
    const [loaded, setLoaded] = useState(false);

    return (
        <Image
            {...props}
            alt={alt}
            // The image may have finished loading before React hydrated.
            ref={(img) => {
                if (img?.complete) setLoaded(true);
            }}
            className={`${className} ${loaded ? "" : "skeleton"}`}
            onLoad={(e) => {
                setLoaded(true);
                onLoad?.(e);
            }}
            onError={(e) => {
                setLoaded(true);
                onError?.(e);
            }}
        />
    );
}
