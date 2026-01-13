// pages/free-courses.tsx

import {GetServerSideProps, GetServerSidePropsContext} from "next";
import FreeAllFilter from "@/components/free-listing-details/all-filter-compo";
import FreeFaq from "@/components/free-listing-details/faq-free";
import HeroFree from "@/components/free-listing-details/hero";
import WallOffFame from "@/components/free-listing-details/wall-off-fame";
import WhatsRightFit from "@/components/free-listing-details/whats-right-fit";
import MetaSeo from "@/layout/metaSeo";
import {FreeCourseListingProvider} from "@/store/free-course-listing-context";
import {Filters, FilteredResponseProps} from "@/type/freecourselisting";

type FreeCoursePageProps = {
  initialFilters: Filters;
  initialData: FilteredResponseProps;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  schemaData: string;
  fullUrl: string;
};

const FreeCourseListing = ({
  initialFilters,
  initialData,
  seoTitle,
  seoDescription,
  seoKeywords,
  schemaData,
  fullUrl,
}: FreeCoursePageProps) => {
  console.log(initialData, "initialData");
  return (
    <MetaSeo
      title={seoTitle}
      description={seoDescription}
      keywords={seoKeywords}
      conicalUrl={fullUrl}
      schemaData={
        initialData.data.bannerdata.title +
        initialData.data.bannerdata.shortdescription
      }
      faqs={initialData.data.faq}>
      <FreeCourseListingProvider
        initialFilters={initialFilters}
        initialData={initialData}>
        <HeroFree />
        <FreeAllFilter />
        <WallOffFame />
        <WhatsRightFit />
        <section className="secPad">
          <FreeFaq />
        </section>
      </FreeCourseListingProvider>
    </MetaSeo>
  );
};

export default FreeCourseListing;

export const getServerSideProps: GetServerSideProps = async (
  ctx: GetServerSidePropsContext
) => {
  const initialFilters: Filters = {
    specialization: [],
    university: [],
    programType: [],
    duration: [],
    admission: [],
    skills: [],
    sortOrder: ["Newest"],
    paged: ["1"],
  };

  let initialData: FilteredResponseProps = {} as FilteredResponseProps;
  let seoTitle = "Free Online Courses | Jaro Education";
  let seoDescription =
    "Access free online courses by Jaro Education. Enhance your skills, advance your career, and explore diverse topics with expert-led learning modules.";
  let seoKeywords =
    "free courses, online education, Jaro Education, skill development";
  let schemaData =
    "vinay free courses, online education, Jaro Education, skill development";

  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_API_URL}free-courses`,
      // `/api/free-courses`

      {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(initialFilters),
      }
    );

    const data = await res.json();
    initialData = data;

    console.log(initialData, "initialData");

    // Optional: dynamic SEO from API response if available
    if (data?.seo) {
      seoTitle = data.seo.seo.seo_title || seoTitle;
      seoDescription = data.seo.seo.seo_description || seoDescription;
      seoKeywords = data.seo.seo.seo_keywords || seoKeywords;
      schemaData = data.seo.seo.seo_schema || schemaData;
    }
  } catch (error) {
    console.error("Failed to fetch free courses:", error);
  }
  const host = ctx.req.headers.host;
  const protocol = "https";
  const fullUrl = `${protocol}://${host}${ctx.resolvedUrl}`;

  return {
    props: {
      initialFilters,
      initialData,
      seoTitle,
      seoDescription,
      seoKeywords,
      schemaData,
      fullUrl,
    },
  };
};
