// pages/[...slugarrNested].tsx
import { GetServerSideProps } from "next";
import MetaSeo from "@/layout/metaSeo";

type Props = {
  channelSlug: string[];
  iframeUrl: string;
  seo_title: string;
  seo_description: string;
  seo_keywords: string;
  canonicalUrl: string;
};

const NestedSlugPage = ({
  channelSlug,
  iframeUrl,
  seo_title,
  seo_description,
  seo_keywords,
  canonicalUrl,
}: Props) => {
  const nestedSlug = channelSlug.join("-");
  console.log(nestedSlug, "nestedSlugnestedSlugnestedSlug");
  if (!iframeUrl) {
    return <div>Page Not Found or Invalid Slug</div>;
  }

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
          src={iframeUrl}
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
  const channelSlug = context.params?.channelSlug as string[];

  // Fallback if not an array
  const nestedSlug = Array.isArray(channelSlug)
    ? channelSlug.join("-")
    : channelSlug;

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
      channelSlug: Array.isArray(channelSlug)
        ? channelSlug
        : [channelSlug],
      iframeUrl,
      seo_title,
      seo_description,
      seo_keywords,
      canonicalUrl,
      hideHeader: true,
      hideFooter: true,
    },
  };
};
NestedSlugPage.hideHeader = true;
NestedSlugPage.hideFooter = true;
export default NestedSlugPage;
