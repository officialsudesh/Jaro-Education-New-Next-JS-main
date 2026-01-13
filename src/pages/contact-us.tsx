import Hero from "@/components/contact-us/hero";
import Maximise from "@/components/contact-us/maximise";
import MetaSeo from "@/layout/metaSeo";
import React from "react";
import { contactUsProps } from "@/type/contactusinterface";
import FormSection from "@/components/contact-us/contactform";
import CustomGoogleMap from "@/components/map-section";
import TrendingCourses from "@/components/homepage/trending-courses";
import SlickSliderDemo from "@/components/satisfied-slider/SlickSliderDemo";
import { GetServerSidePropsContext } from "next";
// import LatestNews from "@/components/homepage/latest-news";
export async function getServerSideProps(ctx: GetServerSidePropsContext) {
  const host = ctx.req.headers.host;
  const protocol = "https";
  const fullUrl = `${protocol}://${host}${ctx.resolvedUrl}`;
  try {
    const showData = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_API_URL}contact-us`,
      {
        method: "POST",
      },
    );
    if (!showData.ok) {
      throw new Error(`Failed to fetch: ${showData.status}`);
    }
    const conatactUsData = await showData.json();
    return {
      props: { conatactUsData, fullUrl, fallback: false },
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

// import type {GetStaticProps} from "next";

// export const getStaticProps: GetStaticProps = async (ctx) => {
//   const host = "https://www.jaroeducation.com//contact-us"; // safer than ctx.req
//   const protocol = "https";
//   const fullUrl = `${protocol}://${host}/contact-us`;

//   try {
//     const showData = await fetch(
//       `${process.env.NEXT_PUBLIC_BASE_API_URL}contact-us`,
//       {
//         method: "POST",
//       }
//     );

//     if (!showData.ok) {
//       throw new Error(`Failed to fetch: ${showData.status}`);
//     }

//     const conatactUsData = await showData.json();

//     return {
//       props: {
//         conatactUsData,
//         fullUrl,
//         fallback: false,
//       },
//       revalidate: 60, // ISR: re-generate every 60 seconds
//     };
//   } catch (error) {
//     console.error("Error in getStaticProps (contact-us):", error);
//     return {
//       redirect: {
//         destination: "/error",
//         permanent: false,
//       },
//     };
//   }
// };

const ContactUs: React.FC<{
  conatactUsData: contactUsProps;
  fullUrl: string;
}> = ({ conatactUsData, fullUrl }) => {
  const data = conatactUsData.data;
  // console.log(conatactUsData, "data locatoins");
  return (
    <MetaSeo
      title={conatactUsData.data.seo.seo.seo_title}
      description={conatactUsData.data.seo.seo.seo_description}
      keywords={conatactUsData.data.seo.seo.seo_description}
      schemaData={conatactUsData.data.seo.seo.seo_schema}
      conicalUrl={fullUrl}
      type="ContactPage"
      faqs={data.faq}
    >
      <Hero
        heading={data.contactbanner.banner_heading}
        subheading={data.contactbanner.banner_short_description}
        faqtext={data.contactbanner.faq_tab}
        faqurl={data.contactbanner.faq_url}
        explore_cta_url={data.contactbanner.explore_cta_url}
        explore_cta_link_text={data.contactbanner.explore_cta_link_text}
      />
      <FormSection
        countryName={data.contactbanner.country}
        addres={data.contactbanner.address}
        telNum={data.contactbanner.contact_no}
        timmings={data.contactbanner.timings}
        videourl={
          data.contactbanner.video_link || data.contactbanner.video_file
        }
        thumbnail={data.contactbanner.form_baground_image}
        contact_form_data={{
          city_options: data.contactus_form.city_options,
          preffdomain_options: data.contactus_form.preffdomain_options,
          careertran_options: data.contactus_form.careertran_options,
          workexp_options: data.contactus_form.workexp_options,
          checkboxes_data: data.contactus_form.checkboxes_data,
        }}
      />
      <SlickSliderDemo satisfiedData={data.testimonial_section} />
      <CustomGoogleMap locationsData={data.map_section} />
      <TrendingCourses
        course_heading={data.trending_course.course_heading}
        short_description={data.trending_course.short_description}
        courses={data.trending_course.courses}
      />
      <Maximise
        subheading={data.maximize_section.short_description}
        heading={data.maximize_section?.maximize_heading}
        calcLists={data.maximize_section.list as []}
      />
    </MetaSeo>
  );
};

export default ContactUs;
