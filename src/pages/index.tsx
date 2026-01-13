// @refresh reset
import Maximise from "@/components/contact-us/maximise";
import AwardsRecognitions from "@/components/homepage/awards-recognitions";
// import CareersSection from "@/components/homepage/career-sec/careerSec";
import FindSolution from "@/components/homepage/find-solution";
import FounderMassege from "@/components/homepage/founder-massage";
import FreeCourses from "@/components/homepage/free-courses";
// import { BlogBanner } from "@/components/homepage/free-courses/ScrollAnimation";
import HeroSection from "@/components/homepage/hero";
import LatestNews from "@/components/homepage/latest-news";
import NeedAssistance from "@/components/homepage/need-assistance";
import PartnersLogos from "@/components/homepage/partners-logo";
import TesimonialSec from "@/components/homepage/testimonails";
import TrendingCourses from "@/components/homepage/trending-courses";
// import JELocations from "@/components/map-section";
// import CustomGoogleMap from "@/components/map-section";
// import PopUpLaunch from "@/components/Popuplaunch";
// import SatisfiedSlider from "@/components/satisfied-slider";
// import SlickSliderDemo from "@/components/satisfied-slider/SlickSliderDemo";
import MetaSeo from "@/layout/metaSeo";
// import Layout from "@/layout";
import { HomeProps, PagePropsWithFullUrl } from "@/type/interface";
import { GetServerSidePropsContext } from "next";
import dynamic from "next/dynamic";

console.log("Home page console");

const SlickSliderDemo = dynamic(
  () => import("@/components/satisfied-slider/SlickSliderDemo"),
  { ssr: false },
);

const CustomGoogleMap = dynamic(() => import("@/components/map-section"), {
  ssr: false,
});

const CareersSection = dynamic(
  () => import("@/components/homepage/career-sec/careerSec"),
  {
    ssr: false,
  },
);

export async function getServerSideProps(ctx: GetServerSidePropsContext) {
  try {
    const showData = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_API_URL}home`,
      {
        method: "POST",
      },
    );
    const homeData = await showData.json();
    const host = ctx.req.headers.host;
    const protocol = "https";
    const fullUrl =
      `${protocol}://${host}${ctx.resolvedUrl}` ||
      "https://www.jaroeducation.com/";
    return {
      props: { homeData, fullUrl, fallback: false },
    };
  } catch (error) {
    return { props: { error: error } };
  }
}

// export async function getStaticProps() {
//   try {
//     const showData = await fetch(
//       `${process.env.NEXT_PUBLIC_BASE_API_URL}home`,
//       {
//         method: "POST",
//         next: {
//           revalidate: 30,
//         },
//         headers: {
//           "Content-Type": "application/json",
//         },
//         // Remove 'next' option - it's for App Router, not Pages Router
//       }
//     );

//     if (!showData.ok) {
//       throw new Error(`API returned ${showData.status}`);
//     }

//     const homeData = await showData.json();
//     const fullUrl = "https://www.jaroeducation.com/";

//     return {
//       props: {homeData, fullUrl},
//       revalidate: 30, // Revalidate every 30 seconds (not inside fetch)
//     };
//   } catch (error: any) {
//     console.error("Static props fetch error:", error);

//     return {
//       props: {
//         homeData: null,
//         fullUrl: "https://www.jaroeducation.com/",
//         error: error.message || "Error fetching data",
//       },
//       revalidate: 10, // Retry sooner if failed
//     };
//   }
// }

export default function Home({
  homeData,
  fullUrl,
}: PagePropsWithFullUrl<HomeProps>) {
  // console.log(homeData.data, "homeData");
  const data = homeData.data;

  return (
    <MetaSeo
      title={homeData.data.seo.seo.seo_title}
      description={homeData.data.seo.seo.seo_description}
      keywords={homeData.data.seo.seo.seo_description}
      conicalUrl={fullUrl}
      type="Home"
      schemaData={homeData.data.seo?.seo?.yoast_head_json?.schema}
      faqs={data.faq}
    >
      <div className="home-wrapper">
        {/* <PopUpLaunch /> */}
        <HeroSection heroData={data.bannerdata} />
        <PartnersLogos
          heading={data.academeic_section.heading}
          Logos={data.academeic_section.partners}
        />
        <FindSolution findData={homeData.data.findwhat_section} />
        <TrendingCourses
          course_heading={data.trending_course.course_heading}
          short_description={data.trending_course.short_description}
          courses={data.trending_course.courses}
        />

        <FreeCourses
          freeCourseData={data.free_courses.courses as []}
          heading={data.free_courses.courses_heading}
        />
        <CareersSection
          videourl={
            data.boost_career.video_url || data.boost_career.video_file.url
          }
          thumbanilImg={data.boost_career.boost_your_image.url}
          description={data.boost_career.career_description}
          cta_name={data.boost_career.cta_lable}
          heading={data.boost_career.heading}
          ctaLink={data.boost_career.career_cta}
        />
        <AwardsRecognitions
          awards_heading={data.award_section.awards_heading}
          short_description={data.award_section.short_description}
          award_posts={data.award_section.award_posts}
        />
        {/* <SatisfiedSlider satisfiedData={data.testimonial_section} /> */}
        <SlickSliderDemo satisfiedData={data.testimonial_section} />

        <FounderMassege
          thumbanailleft={data.founder_section.left_image.url}
          thumbanailright={data.founder_section.right_image.url}
          videourlleft={data.founder_section.video_link_left}
          videourright={data.founder_section.video_link_right}
          ctaLink={data.founder_section.cta_url}
          ctaName={data.founder_section.cta_label}
          title={data.founder_section.heading}
          description={data.founder_section.founder_short_description}
          leftImg={data.founder_section.image.url}
          rightImg={data.founder_section.image_founder.url}
        />
        <LatestNews
          heading={data.news_section.heading}
          news_posts={data.news_section.news_posts}
        />

        <TesimonialSec />

        <NeedAssistance
          heading={data.form_content.heading}
          description={data.form_content.description}
          form_data={data.form_content.form_data as []}
          terms={data.form_content.terms as []}
          timing={data.form_content.timing}
          image_one={data.form_content.image_one}
          image_two={data.form_content.image_two}
          image_three={data.form_content.image_three}
          image_four={data.form_content.image_four}
          image_five={data.form_content.image_five}
          image_six={data.form_content.image_six}
          image_seven={data.form_content.image_seven}
          image_eight={data.form_content.image_eight}
          image_nine={data.form_content.image_nine}
          city_dropdown={data.form_content.city_dropdown as []}
        />

        <CustomGoogleMap locationsData={data.map_section} />

        <Maximise
          heading={data.maximize_section.maximize_heading}
          subheading={data.maximize_section.short_description}
          calcLists={data.maximize_section.list as []}
        />
        {/* </Layout> */}
      </div>
    </MetaSeo>
  );
}
