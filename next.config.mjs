const nextConfig = {
    cacheComponents: true,
    partialPrefetching: true,
    reactCompiler: true,
    images: {
        formats: ['image/avif', 'image/webp'],
        remotePatterns: [{ protocol: 'https', hostname: 'cdn.sanity.io' }],
    },
    headers: async () => (process.env.SITE_URL?.includes('netlify.app') ? [{ source: '/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex' }] }] : []),
}

export default nextConfig
