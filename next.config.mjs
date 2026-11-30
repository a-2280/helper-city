const nextConfig = {
    cacheComponents: true,
    partialPrefetching: true,
    reactCompiler: true,
    images: {
        remotePatterns: [{ protocol: 'https', hostname: 'cdn.sanity.io' }],
    },
}

export default nextConfig
