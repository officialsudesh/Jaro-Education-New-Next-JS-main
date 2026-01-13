// pages/sitemap.txt.tsx
import {GetServerSideProps} from "next";

interface Item {
  id: number;
  title: string;
  link: string;
  date: string;
  type: string;
}

const generateTextSitemap = (items: Item[], baseUrl: string) => {
  return items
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
          const cleanUrl = url.startsWith("https")
            ? new URL(url).pathname
            : url;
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

      return `${baseUrl}/${prefix}${cleanedEndpoint}`;
    })
    .join("\n");
};

export const getServerSideProps: GetServerSideProps = async ({res, req}) => {
  const host = req.headers.host;
  const baseUrl = `https://${host}`; // force https

  // 👇 You can reuse your static + API items logic here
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
  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_API_URL}sitemap`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    const json = await response.json();
    apiItems = json?.data?.items || [];
  } catch (e) {
    console.error("Error fetching API items:", e);
  }

  const allItems = [...staticPages, ...apiItems];
  const sitemapTxt = generateTextSitemap(allItems, baseUrl);

  res.setHeader("Content-Type", "text/plain");
  res.write(sitemapTxt);
  res.end();

  return {props: {}};
};

export default function SitemapTxt() {
  return null; // response already sent
}
