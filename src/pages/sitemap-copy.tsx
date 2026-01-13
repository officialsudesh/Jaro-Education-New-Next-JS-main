// pages/sitemap.xml.tsx
// @refresh reset
import { GetServerSideProps } from "next";

interface Item {
  id: number;
  title: string;
  link: string;
  date: string;
  type: string;
}


// const generateSiteMap = (items: Item[], baseUrl: string) => {
//   return `<?xml version="1.0" encoding="UTF-8"?>
// <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
//   ${items
//     .map((item) => {
//       const typePrefixMap: Record<string, string> = {
//         post: "blog/",
//         university: "our-associations/",
//         freecourses: "free-online-courses/",
//         iframe : "pages/",
//         channel : 'channel/',
//         courses: ''
//       };

//     const getEndpoint = (url: string): string => {
//       try {
//         const cleanUrl = url.startsWith("http") ? new URL(url).pathname : url;
//         const segments = cleanUrl.split("/").filter(Boolean);
     
//         const len = segments.length;
//         if (len >= 2) {
//           return `${segments[len - 2]}/${segments[len - 1]}`;
//         } else if (len === 1) {
//           return segments[0];
//         }
//         return "";
//       } catch {
//         return url;
//       }
//     };



//       const prefix = typePrefixMap[item.type] || "";
//       const endpoint = getEndpoint(item.link);
//      const cleanedEndpoint = endpoint.startsWith("courses/")
//       ? endpoint.replace("courses/", "")
//       : endpoint.startsWith("free-courses/")
//       ? endpoint.replace("free-courses/", "")
//       // : endpoint.startsWith("channel/")
//       // ? endpoint.replace("channel/", "")
//       : endpoint;

//         const url = `${baseUrl}/${prefix}${cleanedEndpoint}`;

//       const lastmod = isNaN(new Date(item.date).getTime())
//         ? new Date().toISOString()
//         : new Date(item.date).toISOString();
//         let priority = "1.0";
//         if (url.includes("/blog")) {
//           priority = "0.9";
//         } else if (url.includes("/our-associations")) {
//           priority = "0.9";
//         }else if (url.includes("/free-online-courses")) {
//           priority = "1.0";
//         }else if (url.includes("/pages")) {
//           priority = "0.8";
//         }else if (url.includes("/channel")) {
//           priority = "0.8";
//         }

//       return `
//       <url>
//         <loc>${url}</loc>
//         <lastmod>${lastmod}</lastmod>
//         <changefreq>weekly</changefreq>
//         <priority>${priority}</priority>
//       </url>`;
//     })
//     .join("")}
// </urlset>`;
// };
const escapeXml = (unsafe: string) =>
  unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

const generateSiteMap = (items: Item[], baseUrl: string) => {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${items
  .map((item) => {
    const typePrefixMap: Record<string, string> = {
      post: "blog/",
      university: "our-associations/",
      freecourses: "free-online-courses/",
      iframe: "pages/",
      channel: "channel/",
      courses: "",
    };

    const getEndpoint = (url: string): string => {
      try {
        const cleanUrl = url.startsWith("http") ? new URL(url).pathname : url;
        const segments = cleanUrl.split("/").filter(Boolean);
        const len = segments.length;
        if (len >= 2) return `${segments[len - 2]}/${segments[len - 1]}`;
        if (len === 1) return segments[0];
        return "";
      } catch {
        return url;
      }
    };

    const prefix = typePrefixMap[item.type] || "";
    const endpoint = getEndpoint(item.link);
    const cleanedEndpoint = endpoint.startsWith("courses/")
      ? endpoint.replace("courses/", "")
      : endpoint.startsWith("free-courses/")
      ? endpoint.replace("free-courses/", "")
      : endpoint;

    const loc = escapeXml(`${baseUrl}/${prefix}${cleanedEndpoint}`);
    const lastmod = escapeXml(
      isNaN(new Date(item.date).getTime())
        ? new Date().toISOString()
        : new Date(item.date).toISOString()
    );

    let priority = "1.0";
    if (loc.includes("/blog")) priority = "0.9";
    else if (loc.includes("/our-associations")) priority = "0.9";
    else if (loc.includes("/free-online-courses")) priority = "1.0";
    else if (loc.includes("/pages")) priority = "0.8";
    else if (loc.includes("/channel")) priority = "0.8";

    return `  <url>
    <loc>${loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>
  </url>`;
  })
  .join("\n")}
</urlset>`;
};


export const getServerSideProps: GetServerSideProps = async ({ res, req }) => {
  const protocol = req.headers["x-forwarded-proto"] || "https";
  const host = req.headers.host;
  const baseUrl = `${protocol}://${host}`;

  const staticSlugs = [
    "",
    "about-us",
    "all-courses-universities",
    "bootcamp",
    "contact-us",
    "faq",
    "investor-relations",
    "jaroconnect",
    "login",
    "marketing",
    "corporate-partnership",
    "privacy-policy",
    "terms-of-use",
    "referrals",
    "student-help-desk",
    "student-greviance",
    "roi",
    "skill-gap",
    // "student-greviance",
    // "lead-gen/corporate-inquiry",
    // "lead-gen/contact-us",
    // "lead-gen/partner-us",
    "lead-gen/student-support",
    "our-associations",
    "free-online-courses",
    "blog",
    "careers",
  ];

  const staticPages: Item[] = staticSlugs.map((slug, index) => ({
    id: 10000 + index,
    title: slug,
    link: slug,
    date: new Date().toISOString(),
    type: "static",
  }));

  let apiItems: Item[] = [];

  const locationPaths = [
    "mumbai",
    "chennai",
    "pune",
    "Hyderabad",
    "Bangalore",
    "Gurugram",
    "Noida",
    "New Delhi",
    "Ahmedabad",
    "Nagpur",
    "Jaipur",
    "Kolkata",
    "Chandigarh",
    "Lucknow",
    "Kochi",
    "Pune",
  ];
  const staticLocation: Item[] = locationPaths.map((slug, index) => (
    
    {
    id: 20000 + index,
    title: `contact-us?location=${slug}`,
    link: `contact-us?location=${slug}`,
    date: new Date().toISOString(),
    type: "static",
  }));

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_API_URL}sitemap`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      }
    );

    const json = await response.json();
    apiItems = json?.data?.items || [];
  } catch (error) {
    console.error("Error fetching dynamic sitemap items:", error);
  }

  const allItems = [...staticPages, ...apiItems, ...staticLocation];
  const sitemap = generateSiteMap(allItems, baseUrl);

  res.setHeader("Content-Type", "text/xml");
  res.write(sitemap);
  res.end();

  return {
    props: {},
  };
};

export default function Sitemap() {
  // This component will not be rendered since the response is already sent
  return null;
}
