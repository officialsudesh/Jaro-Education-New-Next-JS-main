// import type {NextConfig} from "next";

// const nextConfig: NextConfig = {
//   reactStrictMode: true,
//   poweredByHeader: false,
//   compress: true,
//   images: {
//     minimumCacheTTL: 604800,
//     unoptimized: true,
//     domains: [
//       "jaro-website.s3.amazonaws.com",
//       "jaro-website.s3.ap-south-1.amazonaws.com",
//       "cms.jaro.in",
//       process.env.NEXT_PUBLIC_image_domain || "",
//       process.env.NEXT_PUBLIC_BASE_API_URL || "",
//     ].filter(Boolean),
//   },

//   webpack(config, {isServer}) {
//     config.module.rules.push({
//       test: /\.vtt$/,
//       use: [{loader: "file-loader"}],
//     });

//     if (isServer) {
//       config.externals = ["gsap", ...config.externals];
//     }

//     return config;
//   },

//   async headers() {
//     return [
//       {
//         source: "/(.*)", // apply to all routes
//         headers: [
//           {
//             key: "Strict-Transport-Security",
//             value: "max-age=31536000; includeSubDomains; preload",
//           },
//           // { key: "Content-Security-Policy", value: "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https:; style-src 'self' 'unsafe-inline' https:; img-src 'self' data: https:; font-src 'self' https:; connect-src 'self' https:; frame-ancestors 'self';" },
//           {key: "X-Frame-Options", value: "SAMEORIGIN"},
//           {key: "X-Content-Type-Options", value: "nosniff"},
//           {key: "Referrer-Policy", value: "strict-origin-when-cross-origin"},
//           {
//             key: "Access-Control-Allow-Headers",
//             value: "Range",
//           },
//           {
//             key: "Accept-Ranges",
//             value: "bytes",
//           },
//         ],
//       },
//       {
//         source: "/_next/static/:path*",
//         headers: [
//           {key: "Cache-Control", value: "public, max-age=31536000, immutable"},
//         ],
//       },
//       {
//         source: "/:all*(svg|jpg|jpeg|png|gif|ico|webp|avif|ttf|woff|woff2|eot)",
//         headers: [
//           {key: "Cache-Control", value: "public, max-age=31536000, immutable"},
//         ],
//       },
//       {
//         source:
//           "/((?!_next/static|.*\\.(?:svg|jpg|jpeg|png|gif|ico|webp|avif|ttf|woff|woff2|eot|css|js)).*)",
//         headers: [{key: "Cache-Control", value: "public, max-age=3600"}],
//       },
//     ];
//   },

//   eslint: {
//     ignoreDuringBuilds: true,
//   },
// };

// export default nextConfig;

import type {NextConfig} from "next";
import bundleAnalyzer from "@next/bundle-analyzer";

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === "true", // only runs when explicitly enabled
});

const nextConfig: NextConfig = withBundleAnalyzer({
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    minimumCacheTTL: 604800,
    unoptimized: true,
    domains: [
      "jaro-website.s3.amazonaws.com",
      "jaro-website.s3.ap-south-1.amazonaws.com",
      "cms.jaro.in",
      "frontend.jaroeducation.com",
      "test.jaroeducation.com",
      process.env.NEXT_PUBLIC_image_domain || "",
      process.env.NEXT_PUBLIC_BASE_API_URL || "",
    ].filter(Boolean),
  },

  webpack(config, {isServer}) {
    config.module.rules.push({
      test: /\.vtt$/,
      use: [{loader: "file-loader"}],
    });

    if (isServer) {
      config.externals = ["gsap", ...config.externals];
    }

    return config;
  },

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains; preload",
          },
          {key: "X-Frame-Options", value: "SAMEORIGIN"},
          {key: "X-Content-Type-Options", value: "nosniff"},
          {key: "Referrer-Policy", value: "strict-origin-when-cross-origin"},
          {
            key: "Access-Control-Allow-Headers",
            value: "Range",
          },
          {
            key: "Accept-Ranges",
            value: "bytes",
          },
        ],
      },
      {
        source: "/_next/static/:path*",
        headers: [
          {key: "Cache-Control", value: "public, max-age=31536000, immutable"},
        ],
      },
      {
        source: "/:all*(svg|jpg|jpeg|png|gif|ico|webp|avif|ttf|woff|woff2|eot)",
        headers: [
          {key: "Cache-Control", value: "public, max-age=31536000, immutable"},
        ],
      },
      {
        source:
          "/((?!_next/static|.*\\.(?:svg|jpg|jpeg|png|gif|ico|webp|avif|ttf|woff|woff2|eot|css|js)).*)",
        headers: [{key: "Cache-Control", value: "public, max-age=3600"}],
      },
    ];
  },

  eslint: {
    ignoreDuringBuilds: true,
  },
});

export default nextConfig;
