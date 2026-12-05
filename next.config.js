/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: "/collection-:id",
        destination: "/collections/:id",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      { source: "/about", destination: "/" },
      { source: "/catalog", destination: "/" },
      { source: "/catalogue", destination: "/" },
      { source: "/contact", destination: "/" },
      { source: "/collections/:id", destination: "/?page=collection&id=:id" },
    ];
  },
};

module.exports = nextConfig;
