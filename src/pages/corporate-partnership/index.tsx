// import HeroSection from "@/components/homepage/hero";
import React from "react";
import MetaSeo from "@/layout/metaSeo";
import Brands from "@/components/corporate-connect/corporate-brands";
import CorporateCounter from "@/components/corporate-connect/corporate-counter";
import MakingHeadlines from "@/components/corporate-connect/making-headlines";
import CorporateAuthors from "@/components/corporate-connect/corporate-authors";
import Services from "@/components/corporate-connect/corporate-services";
import Offerings from "@/components/corporate-connect/corporate-offerings";
import { corporateProps } from "@/type/corporateinterface";
import CorporateValue from "@/components/corporate-connect/corporate-value";
import CorporateBanner from "@/components/corporate-connect/banner";
import CorporateIndustry from "@/components/corporate-connect/corporate-industry";
import CareersSection from "@/components/homepage/career-sec/careerSec";
import TrendingCourses from "@/components/homepage/trending-courses";
import AwardsRecognitions from "@/components/homepage/awards-recognitions";
import FreeCourses from "@/components/homepage/free-courses";
import SlickSliderDemo from "@/components/satisfied-slider/SlickSliderDemo";
import { GetServerSidePropsContext } from "next";
// import Layout from "@/layout";

type CorporateConnectProps = {
  corporateData: corporateProps;
  fullUrl: string;
};

export async function getServerSideProps(ctx: GetServerSidePropsContext) {
  try {
    const showData = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_API_URL}corporate-connect`,
      {
        method: "POST",
      },
    );
    if (!showData.ok) {
      throw new Error(`Failed to fetch: ${showData.status}`);
    }
    const corporateData = await showData.json();
    const host = ctx.req.headers.host;
    const protocol = "https";
    const fullUrl = `${protocol}://${host}${ctx.resolvedUrl}`;
    return {
      props: { corporateData, fullUrl, fallback: false },
    };
  } catch (error) {
    console.error("Error in getServerSideProps (contact-us):", error);
    return {
      redirect: {
        destination: "/error",
        permanent: false,
      },
    };
  }
}

// static props
// import {GetStaticProps} from "next";

// export const getStaticProps: GetStaticProps = async (ctx) => {
//   try {
//     const showData = await fetch(
//       `${process.env.NEXT_PUBLIC_BASE_API_URL}corporate-connect`,
//       {
//         method: "POST",
//       }
//     );

//     if (!showData.ok) {
//       throw new Error(`Failed to fetch: ${showData.status}`);
//     }

//     const corporateData = await showData.json();

//     // In getStaticProps you can't directly access ctx.req/res.
//     // Instead, construct the canonical URL using NEXT_PUBLIC_SITE_URL.
//     const fullUrl = "https://www.jaroeducation.com//corporate-partnership";

//     return {
//       props: {
//         corporateData,
//         fullUrl,
//         fallback: false,
//       },
//       revalidate: 60, // ISR: Regenerates every 60 seconds
//     };
//   } catch (error) {
//     console.error("Error in getStaticProps (corporate-connect):", error);
//     return {
//       redirect: {
//         destination: "/error",
//         permanent: false,
//       },
//     };
//   }
// };

const CorporateConnect: React.FC<CorporateConnectProps> = ({
  corporateData,
  fullUrl,
}) => {
  const data = corporateData.data;
  return (
    <>
      <MetaSeo
        title={data.seo.seo.seo_title || " Corporate Connect"}
        description={data.seo.seo.seo_description || " Corporate Connect"}
        keywords={data.seo.seo.seo_description || " Corporate Connect"}
        schemaData={data.banner.heading || data.banner.subheading}
        type="CorporateConnect"
        faqs={data.faq}
        conicalUrl={fullUrl}
      >
        <CorporateBanner
          heading={data.banner.heading}
          subheading={data.banner.subheading}
          videoimage={data.banner.videoimage}
          videolink={data.banner.videolink}
          ctatext={data.banner.ctatext}
          ctalink={data.banner.ctalink}
          partnerheading={data.banner.partnerheading}
          partners_logs={data.banner.partners_logs as []}
          videoicon={data.banner.videoicon}
          corporate_form={data.corporate_form}
        />
        <Brands articles={data.articles_section as unknown as []} />
        <CorporateCounter counters={data.corporate_counters as unknown as []} />
        <Services
          heading={data.services.heading}
          subheading={data.services.subheading}
          tabs={data.services.tabs as []}
        />
        <Offerings
          heading={data.offerings.heading}
          subheading={data.offerings.subheading}
          offering_cards={data.offerings.offering_cards as []}
        />
        <CorporateIndustry
          heading={data.industry.heading}
          subheading={data.industry.subheading}
          sectors_heading={data.industry.sectors_heading}
          industry_tabs={data.industry.industry_tabs as []}
        />
        <div className="leftgradient"></div>
        <CareersSection
          videourl={data.video.video_url || data.video.video_file.url}
          thumbanilImg={data.video.boost_your_image}
          description={data.video.career_description}
          cta_name={data.video.cta_lable}
          heading={data.video.heading}
          ctaLink={data.video.cta_lable}
        />
        <CorporateValue
          heading={data.empsvaladds.heading}
          subheading={data.empsvaladds.subheading}
          emps_vals_add={data.empsvaladds.emps_vals_add as []}
          jaro_clients_logs={data.empsvaladds.jaro_clients_logs as []}
        />
        <TrendingCourses
          course_heading={data.trending_course.course_heading}
          short_description={data.trending_course.short_description}
          courses={data.trending_course.courses}
        />
        <FreeCourses
          heading={data.free_courses.courses_heading}
          freeCourseData={data.free_courses.courses as unknown as []}
        />
        <SlickSliderDemo satisfiedData={data.testimonial_section} />
        <AwardsRecognitions
          awards_heading={data.award_section.awards_heading}
          short_description={data.award_section.short_description}
          award_posts={data.award_section.award_posts}
        />
        <MakingHeadlines
          heading={data.education_cards.heading}
          jaro_educations_cards={
            data.education_cards.jaro_educations_cards as []
          }
        />
        <CorporateAuthors
          image_one={data.gallery.image_one}
          image_two={data.gallery.image_two}
          image_three={data.gallery.image_three}
          image_four={data.gallery.image_four}
          image_five={data.gallery.image_five}
          image_six={data.gallery.image_six}
          image_seven={data.gallery.image_seven}
          image_eight={data.gallery.image_eight}
          image_nine={data.gallery.image_nine}
          image_ten={data.gallery.image_ten}
        />
      </MetaSeo>
    </>
  );
};

export default CorporateConnect;
