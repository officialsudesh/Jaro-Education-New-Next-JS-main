import ConfusedStill from "@/components/course-details/confusedStill";
import FAQ from "@/components/course-details/FAQ";
import CustomGoogleMap from "@/components/map-section";
import HeroSec from "@/components/referrals-compos/hero/hero";
import RefProcess from "@/components/referrals-compos/ref-process";
import ReferFrom from "@/components/referrals-compos/refer-form";
import MetaSeo from "@/layout/metaSeo";
import {refarrelsProps} from "@/type/refarrels";
import {GetServerSidePropsContext} from "next";
import React from "react";

type refarrelsPageProps = {
  refrralsData: refarrelsProps;
  fullUrl: string;
};

export async function getServerSideProps(ctx: GetServerSidePropsContext) {
  try {
    const showData = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_API_URL}referals`,
      {
        method: "POST",
      }
    );
    const refrralsData = await showData.json();
    const host = ctx.req.headers.host;
    const protocol = "https";
    const fullUrl = `${protocol}://${host}${ctx.resolvedUrl}`;
    return {
      props: {refrralsData, fullUrl, fallback: false},
    };
  } catch (error) {
    return {props: {error: error}};
  }
}

const Referrals: React.FC<refarrelsPageProps> = ({refrralsData, fullUrl}) => {
  const data = refrralsData.data;
  console.log(data, "data.referalbanner.heading");
  return (
    <MetaSeo
      title={data.seo.seo.seo_title}
      description={data.seo.seo.seo_description}
      keywords={data.seo.seo.seo_description}
      schemaData={
        data.referalbanner.heading || data.referalbanner.shortdescription
      }
      faqs={data.faq}
      conicalUrl={fullUrl}>
      <HeroSec
        thumbImg={data.referalbanner.image}
        videosrc={data.referalbanner.video_link}
        heading={data.referalbanner.heading}
        subheading={data.referalbanner.shortdescription}
      />
      <RefProcess
        heading={data.process.heading}
        details={data.process.details}
      />
      <ReferFrom
        image={data.referform.image}
        heading={data.referform.heading}
        description={data.referform.description}
        cta_text={data.referform.cta_text}
        cta_link={data.referform.cta_link}
        formheading={data.referform.formheading}
        formshortdescription={data.referform.formshortdescription}
        years={data.years}
        term_condition_checkone={data.referform.term_condition_checkone}
        term_condition_checktwo={data.referform.term_condition_checktwo}
      />
      <section className="secPad">
        <ConfusedStill
          heading_still={data.confused.heading_still}
          short_still={data.confused.short_still}
          image={data.confused.image}
          cta_url_still={data.confused.cta_url_still}
          cta_text_still={data.confused.cta_text_still}
        />
      </section>
      <div className="secPad">
        <FAQ
          heading_faq={data.faq.heading_faq}
          sub_heading_faq={data.faq.sub_heading_faq}
          cards={data.faq.cards}
        />
      </div>

      <CustomGoogleMap locationsData={data.map_section} />
    </MetaSeo>
  );
};

export default Referrals;
