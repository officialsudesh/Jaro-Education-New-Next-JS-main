// @refresh reset
/* eslint-disable @typescript-eslint/no-explicit-any */
import BlogsContent from "@/components/blogs/blogsContentSection";
// import Breadscrumps from '@/components/blogs/breadscrums/Breadscrums';
import HeroCardComponent from "@/components/blogs/HeroCard";
import MetaSeo from "@/layout/metaSeo";
import { GetServerSidePropsContext } from "next";
import React, { useEffect, useState } from "react";

const Blogs = ({ data, fullUrl }: any) => {
  const [selectedCategory, setSelectedCategory] = useState<{
    value: string;
    label: string;
  }>();
  const [selectedDate, setSelectedDate] = useState<{
    value: string;
    label: string;
  }>();

  const topic =
    selectedCategory?.value?.toLowerCase() === "all" || !selectedCategory?.value
      ? []
      : [selectedCategory.value.toLowerCase()];

  const date_range =
    selectedDate?.value?.toLowerCase() === "all" || !selectedDate?.value
      ? []
      : [selectedDate.value.toLowerCase()];

  console.log("BlogsdataselectedDate", selectedDate);

  // const filteredBlogs = BlogsContentData?.slice(0, 20);

  const [blogs, setBlogs] = useState<any[]>(
    data?.data?.blogsbanner?.blogs || [],
  );
  const [limit, setLimit] = useState<number>(20);
  const [loading, setLoading] = useState<boolean>(false);

  // Fetch blogs (client-side)

  const fetchBlogs = async (reset = false) => {
    setLoading(true);

    try {
      const response = await fetch(
        // `${process.env.NEXT_PUBLIC_BASE_API_URL}blogs/`,
        "/api/blogs",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            topic: topic,
            date_range: date_range,
            limit,
          }),
        },
      );

      const data = await response.json();
      const newBlogs = data?.data?.blogsbanner?.blogs || [];

      setBlogs(reset ? newBlogs : [...newBlogs]);
    } catch (error) {
      console.error("Error fetching blogs:", error);
    } finally {
      setLoading(false);
    }
  };

  // Trigger on filter change
  useEffect(() => {
    fetchBlogs(true); // reset blogs
  }, [selectedCategory, selectedDate]);

  // Trigger on scroll
  useEffect(() => {
    if (limit > 30) {
      fetchBlogs(); // append
    }
    // console.log(blogs, limit, "blogsblogsblogs123");
  }, [limit]);

  const CardBannerdata = data?.data?.blogsbanner;
  const BlogsContentData = data?.data?.blogsbanner?.blogs;
  // const valuesOnly = selectedCategory.map((item) => item.value);
  // console.log(
  //   [...topic],
  //   [...date_range],
  //   selectedCategory,
  //   "blogsblogsblogs12323"
  // );
  return (
    <MetaSeo
      title={data.data.seo.seo.seo_title}
      description={data.data.seo.seo.seo_description}
      keywords={data.data.seo.seo.seo_description}
      schemaData={data.data.seo.seo.seo_schema}
      type="BlogPosting"
      articleData={{
        headline: CardBannerdata.title,
        datePublished: CardBannerdata.date,
        dateModified: CardBannerdata.modified,
        image: CardBannerdata.featuredImage,
        author: CardBannerdata.author,
      }}
      faqs={CardBannerdata.faq}
      conicalUrl={fullUrl}
    >
      {/* <Breadscrumps /> */}
      <HeroCardComponent
        CardBannerdata={CardBannerdata}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        selectedDate={selectedDate}
        setSelectedDate={setSelectedDate}
      />

      <BlogsContent BlogsContentData={blogs as []} />
      {blogs.length > 0 && (
        <div className="text-center mb-5">
          <button
            onClick={() => setLimit((prev) => prev + 90)}
            className="btnView pointer border-0 d-inline-flex btn btn-primary"
          >
            {loading ? "Loading Blogs" : "View More Blogs"}
          </button>
        </div>
      )}
    </MetaSeo>
  );
};

export default Blogs;

export async function getServerSideProps(ctx: GetServerSidePropsContext) {
  try {
    const showData = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_API_URL}blogs/`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          // topic: [],
          // date_range: [],
          limit: 30,
        }),
      },
    );
    const data = await showData.json();
    const host = ctx.req.headers.host;
    const protocol = "https";
    const fullUrl = `${protocol}://${host}${ctx.resolvedUrl}`;
    return {
      props: { data, fullUrl },
    };
  } catch (error) {
    return { props: { error: error } };
  }
}
