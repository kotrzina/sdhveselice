/** @type {import('next').NextConfig} */
module.exports = {
    output: "export",
    reactStrictMode: true,
    trailingSlash: true,
    env: {
        // fallback for the year in the footer, see components/Footer/Footer.tsx
        BUILD_YEAR: String(new Date().getFullYear()),
    },
    images: {
        loader: "imgix",
        path: "https://noop/",
    },
}
