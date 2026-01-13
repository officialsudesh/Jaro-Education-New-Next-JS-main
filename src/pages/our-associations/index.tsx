import React from "react";
import ConfusedStill from "@/components/course-details/confusedStill";
import CareersSection from "@/components/homepage/career-sec/careerSec";
import PartnersLogos from "@/components/homepage/partners-logo";
import SlickSliderDemo from "@/components/satisfied-slider/SlickSliderDemo";
import FindUniversity from "@/components/university-listing-compos/find-university-filter";
import Hero from "@/components/university-listing-compos/hero";
import UniversityListingFrom from "@/components/university-listing-compos/need-assistence-form";
import MetaSeo from "@/layout/metaSeo";
import {UniversityListFilterProvider} from "@/store/university-listing-context";
import AdmissionSteps from "@/components/university-listing-compos/admissions-steps";
import {UniversityListingProps} from "@/type/universitylisting";
import FAQ from "@/components/course-details/FAQ";
import {GetServerSidePropsContext} from "next";

export async function getServerSideProps(ctx: GetServerSidePropsContext) {
  try {
    const showData = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_API_URL}university-listing`,
      {
        method: "POST",
      }
    );
    const universityListingData = await showData.json();
    const host = ctx.req.headers.host;
    const protocol = "https";
    const fullUrl = `${protocol}://${host}${ctx.resolvedUrl}`;
    return {
      props: {universityListingData, fullUrl, fallback: false},
    };
  } catch (error) {
    return {props: {error: error}};
  }
}

const UniversityListing: React.FC<{
  universityListingData: UniversityListingProps;
  fullUrl: string;
}> = ({universityListingData, fullUrl}) => {
  const data = universityListingData.data;
  // console.log(data, "universityListingData");
  return (
    <MetaSeo
      title={universityListingData.data.seo.seo.seo_title}
      description={universityListingData.data.seo.seo.seo_description}
      keywords={universityListingData.data.seo.seo.seo_description}
      schemaData={universityListingData.data.seo.seo.seo_schema}
      conicalUrl={fullUrl}>
      <Hero bannerData={data.banner} />
      <PartnersLogos
        heading={data.academeic_section.heading}
        Logos={data.academeic_section.partners}
      />
      <UniversityListFilterProvider>
        <FindUniversity findUniversityData={data.findunivercity} />
      </UniversityListFilterProvider>
      <AdmissionSteps
        heading={data.admission.heading}
        short_description={data.admission.short_description}
        cards={data.admission.cards as []}
      />
      <section className="secPad">
        <ConfusedStill
          heading_still={data.still.heading_still}
          short_still={data.still.short_still}
          image={data.still.image}
          cta_url_still={data.still.cta_url_still}
          cta_text_still={data.still.cta_text_still}
        />
      </section>
      <CareersSection
        heading={data.boost_career.heading}
        videourl={data.boost_career.video_url}
        thumbanilImg={data.boost_career.boost_your_image}
        description={data.boost_career.career_description}
        cta_name={data.boost_career.career_cta}
        ctaLink={data.boost_career.cta_lable}
      />
      <SlickSliderDemo satisfiedData={data.testimonial_section} />
      <FAQ
        heading_faq={data.faq.heading_faq}
        sub_heading_faq={data.faq.sub_heading_faq}
        cards={data.faq.cards}
      />
      <UniversityListingFrom
        countryName={data.formsection.heading}
        address={data.formsection.address}
        telNum={data.formsection.phone_no}
        timings={data.formsection.timing_from}
        currTime={""}
        city_options={data.formsection.city_options}
        preffdomain_options={data.formsection.preffdomain_options}
        workexp_options={data.formsection.workexp_options}
        careertran_options={data.formsection.careertran_options}
        checkboxes_data={data.formsection.checkboxes_data}
      />
    </MetaSeo>
  );
};

export default UniversityListing;
