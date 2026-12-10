/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // swcMinify: true,
  reactCompiler: true,
  experimental: {
    // ppr: true,
    // TypeScript 7 ships no JS API; Next 16.4 type-checks through the tsc CLI only when this is on.
    useTypeScriptCli: true,
  },
}

export default nextConfig
