// import BannerHorizontalScroll from "@/components/careers/banner";
import React from "react";
import {GetServerSidePropsContext} from "next";

import dynamic from "next/dynamic";
import ChooseJaro from "@/components/careers/ChooseJaro";
import CurrentOpenings from "@/components/careers/CurrentOpenings";
// import CurrentOpenings from "@/components/careers/CurrentOpenings";
import ExcitedWork from "@/components/careers/ExcitedWork";
import HiringProcess from "@/components/careers/HiringProcess";
import AwardsRecognitions from "@/components/homepage/awards-recognitions";
import {CareersData, JobOpening} from "@/type/career";
import MetaSeo from "@/layout/metaSeo";
// import CareersBanner from "@/components/careers/banner/career-banner";

const BannerScroll = dynamic(
  () => import("@/components/careers/banner/index"),
  {
    ssr: false,
  }
);

interface CareerProps {
  CareersData: CareersData;
  fullUrl: string;
}

const groupJobsByTabTitle = (jobs: JobOpening[]) => {
  const groupedJobs: {[key: string]: JobOpening[]} = {};

  jobs.forEach((job) => {
    if (!job.tabtitle) return;

    if (!groupedJobs[job.tabtitle]) {
      groupedJobs[job.tabtitle] = [];
    }

    groupedJobs[job.tabtitle].push(job);
  });

  return Object.entries(groupedJobs).map(([tabtitle, jobs]) => ({
    tabtitle,
    eventKey: tabtitle.toLowerCase().replace(/\s+/g, "-"), // Convert to lowercase & hyphenate
    heading: tabtitle,
    jobs,
  }));
};

const CareersPage: React.FC<CareerProps> = ({CareersData, fullUrl}) => {
  if (!CareersData || !CareersData.data) {
    return null;
  }

  const {
    banner,
    your_career,
    hiring_process,
    award_section,
    career_card,
    jobs,
    jobcontent,
  } = CareersData.data;

  const openings = Array.isArray(jobs)
    ? groupJobsByTabTitle(jobs as JobOpening[])
    : [];

  return (
    <MetaSeo
      title={CareersData.data.seo.seo.seo_title}
      description={CareersData.data.seo.seo.seo_description}
      keywords={CareersData.data.seo.seo.seo_description}
      conicalUrl={fullUrl}
      faqs={CareersData.data.faq}
      schemaData={
        CareersData.data.seo.seo.seo_title +
        CareersData.data.seo.seo.seo_description
      }>
      <BannerScroll
        heading={`${banner.heading}`}
        cta_link_text={banner.cta_link_text}
        cta_url={banner.cta_url}
        top_left_img={banner.top_left_img}
        top_right_img={banner.top_right_img}
        mid_video_img={banner.mid_video_img}
        mid_video_link={banner.mid_video_link}
        botm_img_one={banner.botm_img_one}
        botm_img_two={banner.botm_img_two}
        botm_img_three={banner.botm_img_three}
        botm_img_four={banner.botm_img_four}
      />
      {/* <CareerList careers={careerData} /> */}
      <ChooseJaro heading={your_career.heading} cards={your_career.cards} />
      <HiringProcess
        heading={hiring_process.heading}
        subheading={hiring_process.subheading}
        process={hiring_process.process}
      />
      <CurrentOpenings
        heading_career={jobcontent.heading_career}
        description_career={jobcontent.description_career}
        openings={openings}
      />
      <ExcitedWork
        image={career_card.image}
        heading={career_card.heading}
        subheading={career_card.subheading}
        cta_link_text={career_card.cta_link_text}
      />
      <AwardsRecognitions
        awards_heading={award_section.awards_heading}
        short_description={award_section.short_description}
        award_posts={award_section.award_posts}
      />
    </MetaSeo>
  );
};

export async function getServerSideProps(ctx: GetServerSidePropsContext) {
  try {
    const showData = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_API_URL}career`,
      {
        method: "POST",
      }
    );
    const CareersData = await showData.json();
    const host = ctx.req.headers.host;
    const protocol = "https";
    const fullUrl = `${protocol}://${host}${ctx.resolvedUrl}`;
    if (!CareersData || !CareersData.data) {
      return {props: {error: "Invalid API response"}};
    }
    return {
      props: {CareersData, fullUrl, fallback: false},
    };
  } catch (error) {
    return {props: {error: error}};
  }
}

export default CareersPage;
