import type { NextConfig } from "next"

const apiProxyTarget = process.env.API_PROXY_TARGET

const nextConfig: NextConfig = {
  experimental: {
    globalNotFound: true,
  },
  async rewrites() {
    if (!apiProxyTarget) return []
    return [
      {
        source: "/api/:path*",
        destination: `${apiProxyTarget.replace(/\/$/, "")}/:path*`,
      },
    ]
  },
}

export default nextConfig
