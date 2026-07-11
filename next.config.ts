import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
    experimental: {
        cacheLife: {
            'ecom-heavy-traffic' : {
                stale: 10,
                revalidate: 60,
                expire: 3600
            }
        }
    }
};

export default nextConfig;
