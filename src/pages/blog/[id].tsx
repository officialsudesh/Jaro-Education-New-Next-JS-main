/* eslint-disable @typescript-eslint/no-explicit-any */
import BlogsDetailsBelowContent from "@/components/blogs/BlogsDetailsContent";
// import Breadscrumps from '@/components/blogs/breadscrums/Breadscrums';
import BlogDetailsCard from "@/components/blogs/HeroCard/BlogDetailscard";
import MetaSeo from "@/layout/metaSeo";
import React from "react";

const BlogsDetails = ({ data, fullUrl }: any) => {
  const CardBannerdata = data?.data;

  return (
    <MetaSeo
      title={CardBannerdata.seo.seo.seo_title}
      description={CardBannerdata.seo.seo.seo_description}
      keywords={CardBannerdata.seo.seo.seo_description}
      conicalUrl={fullUrl}
      type="BlogPosting"
      articleData={{
        headline: CardBannerdata.title,
        datePublished: CardBannerdata.date,
        dateModified: CardBannerdata.modified,
        image: CardBannerdata.featuredImage,
        author: CardBannerdata.author,
      }}
      faqs={CardBannerdata.faq}
    >
      <BlogDetailsCard CardBannerdata={CardBannerdata} />
      <BlogsDetailsBelowContent BlogsDetailsBelowContentData={CardBannerdata} />
    </MetaSeo>
  );
};

export default BlogsDetails;

export async function getServerSideProps(ctx: any) {
  const { id } = ctx.query;
  const slug = Array.isArray(id) ? id[0] : id;

  const host = ctx.req.headers.host;
  const protocol = "https";
  const fullUrl = `${protocol}://${host}${ctx.resolvedUrl}`;

  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_API_URL}blogs/${slug}`,
      { method: "POST" },
    );

    if (!res.ok) {
      throw new Error(`Failed to fetch: ${res.status}`);
    }

    const data = await res.json();
    return { props: { data, fullUrl } };
  } catch (error) {
    console.error("Error fetching blog details:", error);
    return { props: { data: null, fullUrl } };
  }
}