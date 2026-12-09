/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    // The site lives under /dv (Dhivehi) and /en (English).
    return [{ source: "/", destination: "/dv", permanent: false }];
  },
};

export default nextConfig;
