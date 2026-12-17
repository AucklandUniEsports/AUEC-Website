import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    // Prerenders each page's shell (layout, heroes, skeletons) so it can be
    // served and prefetched instantly, while uncached data streams in.
    cacheComponents: true,
    turbopack: {
        root: __dirname,
    },
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "hizvklozfaxggijszcab.supabase.co",
                pathname: "/storage/v1/object/public/**",
            },
        ],
    },
};

export default nextConfig;
