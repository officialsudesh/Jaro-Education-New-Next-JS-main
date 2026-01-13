// pages/[channelSlug].tsx
import MetaSeo from "@/layout/metaSeo";
import { GetServerSideProps } from "next";

type Props = {
  channelSlug: string;
  iframeUrl: string;
  seo_title: string;
  seo_description: string;
  seo_keywords: string;
  conicalUrl: string;
};

const ChannelPage = ({
  channelSlug,
  iframeUrl,
  seo_title,
  seo_description,
  seo_keywords,
  conicalUrl,
}: Props) => {
  console.log(
    channelSlug,
    iframeUrl,
    // seo_title,
    // seo_description,
    // seo_keywords,
    conicalUrl,
    "iframe12345"
  );
  if (!iframeUrl) {
    return <div>Page Not Found or Invalid Slug</div>;
  }

  return (
    <MetaSeo
      title={seo_title || `Jaro Education`}
      description={seo_description}
      keywords={seo_keywords || seo_description}
      conicalUrl={conicalUrl}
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
          // title={`Iframe for ${channelSlug}`}
          style={{
            border: "none",
            height: "100%",
            width: "100%",
            // overflow: "hidden",
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        />
      </div>
    </MetaSeo>
  );
};

export const getServerSideProps: GetServerSideProps = async (context) => {
  const channelSlug = context.params?.channelSlug as string;
  let iframeUrl: string | null = null;
  let seo_title: string | null = null;
  let seo_description: string | null = null;
  let seo_keywords: string | null = null;
  let conicalUrl: string | null = null;
  const host = context.req.headers.host;
  const protocol = context.req.headers["x-forwarded-proto"] || "https";
  const fullUrl = `${protocol}://${host}${context.resolvedUrl}`;

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_API_URL}page`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ slug: channelSlug }),
    });

    const data = await res.json();

    // Assuming `data?.meta?.url` or similar key contains the actual iframe URL
    iframeUrl = data?.data.pages[0]?.content || null;
    seo_title = data?.data.pages[0]?.seo.seo_title || null;
    seo_description = data?.data.pages[0]?.content || null;
    seo_keywords = data?.data.pages[0]?.content || null;
    conicalUrl = fullUrl;
  } catch (error) {
    console.error("Error fetching page data:", error);
  }

  return {
    props: {
      channelSlug,
      iframeUrl,
      seo_title,
      seo_description,
      seo_keywords,
      conicalUrl,
      hideHeader: true,
      hideFooter: true,
    },
  };
};

ChannelPage.hideHeader = true;
ChannelPage.hideFooter = true;

export default ChannelPage;
