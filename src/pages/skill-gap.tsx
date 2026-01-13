import React from "react";
import MetaSeo from "@/layout/metaSeo";
import SkillBanner from "@/components/skill-gap-calculator/baneer";
import SkillTabs from "@/components/skill-gap-calculator/skill-tabs";
import SkillCounter from "@/components/skill-gap-calculator/skill-counter";
import SkillGapScore from "@/components/skill-gap-calculator/skill-gap-score";
import SkillCareer from "@/components/skill-gap-calculator/skill-career";
import SlickSliderDemo from "@/components/satisfied-slider/SlickSliderDemo";
import SkillOfferEnds from "@/components/skill-gap-calculator/skill-timerstamp";
import {SkillProps} from "@/type/skillgapinterface";
import Disclaimer from "@/components/skill-gap-calculator/skill-Disclaimer";
import {GetServerSidePropsContext} from "next";

type SkillGapProps = {
  skillData: SkillProps;
  fullUrl: string;
};

export async function getServerSideProps(ctx: GetServerSidePropsContext) {
  try {
    const showData = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_API_URL}skill-gap`,
      {
        method: "POST",
      }
    );
    const skillData = await showData.json();
    const host = ctx.req.headers.host;
    const protocol = "https";
    const fullUrl = `${protocol}://${host}${ctx.resolvedUrl}`;
    return {
      props: {skillData, fullUrl, fallback: false},
    };
  } catch (error) {
    return {props: {error: error}};
  }
}

const LoginPage: React.FC<SkillGapProps> = ({skillData, fullUrl}) => {
  const data = skillData.data;

  return (
    <MetaSeo
      title={data.seo.seo.seo_title}
      description={data.seo.seo.seo_description}
      keywords={data.seo.seo.seo_description}
      schemaData={data.seo.seo.seo_schema}
      conicalUrl={fullUrl}>
      <SkillBanner
        image={data.banner.image}
        heading={data.banner.heading}
        title={data.banner.title}
        title_points={data.banner.title_points}
        cta_linktext={data.banner.cta_linktext}
        cta_url={data.banner.cta_url}
      />
      <SkillTabs cards={data.verticalcards.cards as []} />
      <SkillCounter
        heading={data.corporate_counters.heading}
        cards={data.corporate_counters.cards as []}
      />
      <SkillGapScore
        heading={data.skill_gap_score.heading}
        cards={data.skill_gap_score.cards as []}
      />
      <SkillCareer
        title={data.career_card.title}
        image={data.career_card.image}
        sub_title={data.career_card.sub_title}
        cta_link_text={data.career_card.cta_link_text}
        cta_file={data.career_card.cta_file}
        cta_url={data.career_card.cta_url}
      />
      <SlickSliderDemo satisfiedData={data.testimonial_section} />
      <SkillOfferEnds
        title={""}
        cta_link_text={data.whitecard.cta_link_text}
        cta_url={data.whitecard.cta_url}
      />
      <Disclaimer content={data.disclaimer_content.content} />
    </MetaSeo>
  );
};

export default LoginPage;
