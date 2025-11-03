const nextConfig = {
    reactStrictMode: true,
    webpack: (config) => {
        config.resolve.alias = {
            ...(config.resolve.alias || {}),
            "pino-pretty": false,
            encoding: false,
        };
        return config;
    },
};
export default nextConfig;
