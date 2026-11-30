const nextConfig = {
    cacheComponents: true,
    partialPrefetching: true,
    reactCompiler: true,
    images: {
        formats: ['image/avif', 'image/webp'],
        remotePatterns: [{ protocol: 'https', hostname: 'cdn.sanity.io' }],
    },
}

export default nextConfig
