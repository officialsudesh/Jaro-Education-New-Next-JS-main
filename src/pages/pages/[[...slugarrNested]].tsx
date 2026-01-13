// pages/[...slugarrNested].tsx
import { GetServerSideProps } from "next";
import MetaSeo from "@/layout/metaSeo";

type Props = {
  slugarrNested: string[];
  iframeUrl: string;
  seo_title: string;
  seo_description: string;
  seo_keywords: string;
  canonicalUrl: string;
  utmData: {
    utm_source: string | null;
    utm_medium: string | null;
    utm_content: string | null;
    utm_campaign: string | null;
    utm_keyword: string | null;
    utm_term: string | null;
    utm_adgroup: string | null;
    gclid: string | null;
  };
};

const NestedSlugPage = ({
  slugarrNested,
  iframeUrl,
  seo_title,
  seo_description,
  seo_keywords,
  canonicalUrl,
  utmData
}: Props) => {
  const nestedSlug = slugarrNested.join("-");
  console.log(nestedSlug, "nestedSlugnestedSlugnestedSlug");
  if (!iframeUrl) {
    return <div>Page Not Found or Invalid Slug</div>;
  }

  //Utm tracker code start

  const encodedPageUrl = encodeURIComponent(canonicalUrl);

  // Build query params from utmData
  const utmQuery = new URLSearchParams();

  Object.entries(utmData).forEach(([key, value]) => {
    if (value) {
      utmQuery.append(key, value);
    }
  });

  // Final iframe src with UTMs
  // const iframeSrc = `${iframeUrl}${
  //   iframeUrl.includes("?") ? "&" : "?"
  // }${utmQuery.toString()}`;
  const iframeSrc = `${iframeUrl}${
    iframeUrl.includes("?") ? "&" : "?"
  }${utmQuery.toString()}&source_url=${encodedPageUrl}`;

  //UTM tracker code end

  return (
    <MetaSeo
      title={seo_title || `Jaro Education`}
      description={seo_description}
      keywords={seo_keywords || seo_description}
      conicalUrl={canonicalUrl}
    >
      <div
        className="custom-iframe"
        style={{
          height: "100vh",
          width: "100vw",
          overflow: "hidden",
        }}
      >
        <iframe
          src={iframeSrc}
          style={{
            border: "none",
            height: "100%",
            width: "100%",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        />
      </div>
    </MetaSeo>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const slugarrNested = context.params?.slugarrNested as string[];

  // Fallback if not an array
  const nestedSlug = Array.isArray(slugarrNested)
    ? slugarrNested.join("-")
    : slugarrNested;

  //Abhijit code start

  const {
    utm_source = null,
    utm_medium = null,
    utm_content = null,
    utm_campaign = null,
    utm_keyword = null,
    utm_term = null,
    utm_adgroup = null,
    gclid = null,
  } = context.query;

  const utmData = {
    utm_source: Array.isArray(utm_source) ? utm_source[0] : utm_source,
    utm_medium: Array.isArray(utm_medium) ? utm_medium[0] : utm_medium,
    utm_content: Array.isArray(utm_content) ? utm_content[0] : utm_content,
    utm_campaign: Array.isArray(utm_campaign) ? utm_campaign[0] : utm_campaign,
    utm_keyword: Array.isArray(utm_keyword) ? utm_keyword[0] : utm_keyword,
    utm_term: Array.isArray(utm_term) ? utm_term[0] : utm_term,
    utm_adgroup: Array.isArray(utm_adgroup) ? utm_adgroup[0] : utm_adgroup,
    gclid: Array.isArray(gclid) ? gclid[0] : gclid,
  };
  //UTM tracker code end

  let iframeUrl: string | null = null;
  let seo_title: string | null = null;
  let seo_description: string | null = null;
  let seo_keywords: string | null = null;
  let canonicalUrl: string | null = null;

  const host = context.req.headers.host;
  const protocol = context.req.headers["x-forwarded-proto"] || "https";
  const fullUrl = `${protocol}://${host}${context.resolvedUrl}`;

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_API_URL}page`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ slug: nestedSlug }),
    });

    const data = await res.json();
    const pageData = data?.data?.pages?.[0];

    iframeUrl = pageData?.content || null;
    seo_title = pageData?.seo?.seo_title || null;
    seo_description = pageData?.seo?.seo_description || null;
    seo_keywords = pageData?.seo?.seo_keywords || null;
    canonicalUrl = fullUrl;
  } catch (error) {
    console.error("Error fetching page data:", error);
  }

  return {
    props: {
      slugarrNested: Array.isArray(slugarrNested)
        ? slugarrNested
        : [slugarrNested],
      iframeUrl,
      seo_title,
      seo_description,
      seo_keywords,
      canonicalUrl,
      hideHeader: true,
      hideFooter: true,
      utmData,
    },
  };
};
NestedSlugPage.hideHeader = true;
NestedSlugPage.hideFooter = true;
export default NestedSlugPage;
