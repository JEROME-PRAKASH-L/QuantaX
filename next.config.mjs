const pages = process.env.NEXT_PUBLIC_GITHUB_PAGES === "true";

/** @type {import("next").NextConfig} */
export default {
  devIndicators: false,
  ...(pages && {
    output: "export",
    basePath: "/QuantaX",
    trailingSlash: true,
  }),
};
