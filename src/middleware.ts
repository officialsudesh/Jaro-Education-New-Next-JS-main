// import { NextResponse } from "next/server";
// import type { NextRequest } from "next/server";

// export function middleware(req: NextRequest) {
//   const url = req.nextUrl.clone();
//   const lowercasePath = url.pathname.toLowerCase();

//   // Skip _next paths (e.g., static assets, image optimization, etc.)
//   if (url.pathname.startsWith("/_next/")) {
//     return NextResponse.next();
//   }

//   // Redirect to lowercase path
//   if (url.pathname !== lowercasePath) {
//     url.pathname = lowercasePath;
//     return NextResponse.redirect(url);
//   }

//   // Create response and set SEO header
//   const response = NextResponse.next();
//   response.headers.set(
//     "X-Robots-Tag",
//     "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
//   );

//   return response;
// }

// import { NextResponse } from "next/server";
// import type { NextRequest } from "next/server";

// const allowedOrigins = [
//   "https://jaro.in/",
//   'http://terra-web.irepo.in:3005/',
//   'http://13.127.20.141:3000/',
//   'https://www.jaroeducation.com/'
// ]; // strict allowlist

// export function middleware(req: NextRequest) {
//   const url = req.nextUrl.clone();
//   const lowercasePath = url.pathname.toLowerCase();

//   // Skip _next paths (static assets, images, etc.)
//   if (url.pathname.startsWith("/_next/")) {
//     return NextResponse.next();
//   }

//   // Redirect to lowercase path
//   if (url.pathname !== lowercasePath) {
//     url.pathname = lowercasePath;
//     return NextResponse.redirect(url);
//   }

//   // CORS handling for API routes
//   if (url.pathname.startsWith("/api/")) {
//     const origin = req.headers.get("origin");
//     const res = NextResponse.next();

//     if (origin && allowedOrigins.includes(origin)) {
//       res.headers.set("Access-Control-Allow-Origin", origin);
//       res.headers.set("Vary", "Origin");
//       res.headers.set(
//         "Access-Control-Allow-Methods",
//         "GET, POST, PUT, DELETE, OPTIONS"
//       );
//       res.headers.set(
//         "Access-Control-Allow-Headers",
//         "Content-Type, Authorization"
//       );
//       res.headers.set("Access-Control-Allow-Credentials", "true");
//     } else if (origin) {
//       return new NextResponse("CORS Origin Not Allowed", { status: 403 });
//     }

//     return res;
//   }

//   // Create response and set SEO header
//   const response = NextResponse.next();
//   response.headers.set(
//     "X-Robots-Tag",
//     "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
//   );

//   return response;
// }

// // Apply middleware to all pages + API routes
// export const config = {
//   matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
// };

// middleware.ts

// import { NextResponse } from "next/server";
// import type { NextRequest } from "next/server";

// const allowedOrigins = [
//   "https://jaro.in",
//   "https://cms.jaro.in",
//   "http://terra-web.irepo.in:3005",
//   "http://13.127.20.141:3000",
//   "https://www.jaroeducation.com",
//   "http://localhost:3000",
//   "http://localhost:3001",
// ];

// export function middleware(req: NextRequest) {
//   const url = req.nextUrl.clone();
//   const lowercasePath = url.pathname.toLowerCase();

//   //  Handle CORS for API routes
//   if (url.pathname.startsWith("/api/")) {
//     const origin = req.headers.get("origin") || "";

//     // Handle preflight OPTIONS request
//     if (req.method === "OPTIONS") {
//       const preflight = NextResponse.json({}, { status: 200 });
//       if (allowedOrigins.includes(origin)) {
//         setCorsHeaders(preflight, origin);
//       }
//       return preflight;
//     }

//     // Normal API request
//     const res = NextResponse.next();
//     if (allowedOrigins.includes(origin)) {
//       setCorsHeaders(res, origin);
//     } else if (origin) {
//       return new NextResponse("CORS Origin Not Allowed", { status: 403 });
//     }
//     return res;
//   }

//   //  Skip static assets
//   if (url.pathname.startsWith("/_next/") || url.pathname.includes(".")) {
//     return NextResponse.next();
//   }

//   //  Lowercase path redirect
//   if (url.pathname !== lowercasePath) {
//     url.pathname = lowercasePath;
//     return NextResponse.redirect(url);
//   }

//   //  Add SEO headers for normal pages
//   const response = NextResponse.next();
//   response.headers.set(
//     "X-Robots-Tag",
//     "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
//   );

//   return response;
// }

// // Helper to set CORS headers
// function setCorsHeaders(res: NextResponse, origin: string) {
//   res.headers.set("Access-Control-Allow-Origin", origin);
//   res.headers.set("Vary", "Origin");
//   res.headers.set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
//   res.headers.set("Access-Control-Allow-Headers", "Content-Type, Authorization");
//   res.headers.set("Access-Control-Allow-Credentials", "true");
// }

// //  Match only API + all other pages (skip assets)
// export const config = {
//   matcher: [
//     "/api/:path*",           // API routes
//     "/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)" // Pages without extensions
//   ]
// };

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import redirectMap from "./redirect-map";

const allowedOrigins = [
  "https://jaro.in",
  "https://cms.jaro.in",
  "http://terra-web.irepo.in:3005",
  "http://13.127.20.141:3000",
  "https://www.jaroeducation.com",
  "http://localhost:3000",
  "http://localhost:3001",
  "https://jaro.terralogic.in",
  "https://backenduat.jaroeducation.com",
  "http://backenduat.jaroeducation.com",
  "https://jaroeducation.com",
  "https://frontenduat.jaroeducation.com",
  "http://frontenduat.jaroeducation.com",
  "http://frontend.jaroeducation.com",
  "https://frontend.jaroeducation.com",
  "http://backend.jaroeducation.com",
  "https://backend.jaroeducation.com",
  "https://test.jaroeducation.com",

  "http://127.0.0.1:3001",
  "http://0.0.0.0:3001",
  "http://127.0.0.1:3000",
  "http://0.0.0.0:3000",
];

export function middleware(req: NextRequest) {
  const url = req.nextUrl.clone();
  const lowercasePath = url.pathname.toLowerCase();

  // Handle CORS for API routes
  if (url.pathname.startsWith("/api/")) {
    const origin = req.headers.get("origin") || "";

    // Preflight request
    if (req.method === "OPTIONS") {
      const preflight = NextResponse.json({}, { status: 200 });
      if (allowedOrigins.includes(origin)) {
        setCorsHeaders(preflight, origin);
      } else {
        // still set generic headers (without Origin)
        setCorsHeaders(preflight);
      }
      return preflight;
    }

    // Normal API request
    if (!origin) {
      // Allow internal requests (server-to-server or proxy)
      return NextResponse.next();
    }

    if (origin && !allowedOrigins.includes(origin)) {
      console.warn(`Blocked request from origin: ${origin}`);
      return new NextResponse("CORS Origin Not Allowed", { status: 403 });
    }

    const res = NextResponse.next();
    if (allowedOrigins.includes(origin)) {
      setCorsHeaders(res, origin);
    }
    return res;
  }

  // Skip static assets
  if (url.pathname.startsWith("/_next/") || url.pathname.includes(".")) {
    return NextResponse.next();
  }

  // console.log("Processing request for:", redirectMap);

  // ===============================
  // REDIRECT MAP (FROM EXCEL)
  // ===============================
  const pathname = url.pathname.toLowerCase();
  const mappedRedirect = redirectMap[pathname];

  // if (mappedRedirect) {
  //   const redirectUrl = `${req.nextUrl.origin}${mappedRedirect}`;
  //   return NextResponse.redirect(redirectUrl, 301);
  // }

  if (mappedRedirect) {
    if (url.pathname.startsWith("/contact-us/")) {
      const city = url.pathname.split("/")[2];

      if (city) {
        const redirectUrl = `${req.nextUrl.origin}/contact-us?location=${city}`;

        return new Response(null, {
          status: 301,
          headers: {
            Location: redirectUrl,
          },
        });
      }
    } else {
      const redirectUrl = `${req.nextUrl.origin}${mappedRedirect}`;
      return NextResponse.redirect(redirectUrl, 301);
    }
  }

  // Handle specific redirect for bharo-udaan-kamiyabi-ki/mba/ to bharo-udaan-kamiyabi-ki-mba/
  if (
    url.pathname === "/bharo-udaan-kamiyabi-ki/mba/" ||
    url.pathname === "/bharo-udaan-kamiyabi-ki/mba"
  ) {
    url.pathname = "/bharo-udaan-kamiyabi-ki-mba/";
    return NextResponse.redirect(url, 301);
  }

  // Handle specific redirect for bharo-udaan-kamiyabi-ki/mba/ to bharo-udaan-kamiyabi-ki-mba/
  if (
    url.pathname === "/amity-university/" ||
    url.pathname === "/amity-university" ||
    url.pathname === "/chandigarh-university/" ||
    url.pathname === "/chandigarh-university" ||
    url.pathname === "/dayananda-sagar-university-bengaluru/" ||
    url.pathname === "/dayananda-sagar-university-bengaluru" ||
    url.pathname === "/dr-dy-patil-vidyapeeth/" ||
    url.pathname === "/dr-dy-patil-vidyapeeth" ||
    url.pathname === "/iitm-pravartak/" ||
    url.pathname === "/iitm-pravartak" ||
    url.pathname === "/loyola-institute-of-business-administration/" ||
    url.pathname === "/loyola-institute-of-business-administration" ||
    url.pathname === "/manipal-university-jaipur/" ||
    url.pathname === "/manipal-university-jaipur" ||
    url.pathname === "/symbosis-international-university/" ||
    url.pathname === "/symbosis-international-university" ||
    url.pathname === "/weschool-online-pgdm-course/" ||
    url.pathname === "/weschool-online-pgdm-course"
  ) {
    url.pathname = `/our-associations/${url.pathname.split("/")[1]}/`;
    return NextResponse.redirect(url, 301);
  }

  // Lowercase path redirect
  if (url.pathname !== lowercasePath) {
    url.pathname = lowercasePath;
    return NextResponse.redirect(url);
  }

  // SEO headers for pages
  const response = NextResponse.next();
  response.headers.set(
    "X-Robots-Tag",
    "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
  );
  return response;
}

// Helper: set CORS headers
function setCorsHeaders(res: NextResponse, origin?: string) {
  if (origin) {
    res.headers.set("Access-Control-Allow-Origin", origin);
    res.headers.set("Vary", "Origin");
  }
  res.headers.set(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, DELETE, OPTIONS"
  );
  res.headers.set(
    "Access-Control-Allow-Headers",
    "Content-Type, Authorization, X-Requested-With"
  );
  res.headers.set("Access-Control-Allow-Credentials", "true");
}

// Apply only on APIs and HTML pages (skip assets)
export const config = {
  matcher: [
    "/api/:path*",
    "/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)",
  ],
};
