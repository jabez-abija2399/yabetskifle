const nextConfig = {
  // The homepage is the static 3D site in public/home.html, built from the
  // Yabets-Kifle repo. Remove this rule to bring back src/app/page.tsx.
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/home.html" },
        // Project detail pages, from the same repo.
        { source: "/work/:slug", destination: "/work/:slug.html" },
      ],
    };
  },
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 86400,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "uypkccrufloxocjbzbaj.supabase.co",
        port: "",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
};

export default nextConfig;

