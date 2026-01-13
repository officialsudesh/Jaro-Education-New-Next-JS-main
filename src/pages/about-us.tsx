import React from "react";
import MetaSeo from "@/layout/metaSeo";
import AboutBanner from "@/components/about-us/about-banner";
import VissionMission from "@/components/about-us/vission-misson";
import CarrerCouselling from "@/components/about-us/carrer-couselling";
import AboutMaximize from "@/components/about-us/about-maximize";
import PartnersLogos from "@/components/homepage/partners-logo";
import AboutCorporatePartners from "@/components/about-us/about-corporate";
import AwardsRecognitions from "@/components/homepage/awards-recognitions";
import MakingHeadlines from "@/components/corporate-connect/making-headlines";
import CorporateAuthors from "@/components/corporate-connect/corporate-authors";
import CustomGoogleMap from "@/components/map-section";
import AboutEdutechIndustry from "@/components/about-us/about-edutech";
import FounderMassege from "@/components/homepage/founder-massage";
import AssistanceForm from "@/components/filter-course-universities/assistance-form";
import { AboutUsProps } from "@/type/aboutusinterface";
import AboutOurStory from "@/components/about-us/about-story";
import { GetServerSidePropsContext } from "next";

type AboutUsPageProps = {
  aboutUsData: AboutUsProps;
  fullUrl: string;
};

export async function getServerSideProps(ctx: GetServerSidePropsContext) {
  try {
    const showData = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_API_URL}about-us`,
      {
        method: "POST",
      },
    );

    if (!showData.ok) {
      throw new Error(`Failed to fetch: ${showData.status}`);
    }

    const aboutUsData = await showData.json();

    const host = ctx.req.headers.host;
    const protocol = "https";
    const fullUrl = `${protocol}://${host}${ctx.resolvedUrl}`;

    return {
      props: { aboutUsData, fullUrl, fallback: false },
    };
  } catch (error) {
    console.error("Error in getServerSideProps (about-us page):", error);

    return {
      redirect: {
        destination: "/error",
        permanent: false,
      },
    };
  }
}

const AboutUS: React.FC<AboutUsPageProps> = ({ aboutUsData, fullUrl }) => {
  const data = aboutUsData.data;

  console.log(aboutUsData, "aboutUsData");
  return (
    <MetaSeo
      title={data.seo.seo.seo_title}
      description={data.seo.seo.seo_description}
      keywords={data.seo.seo.seo_description}
      type="AboutPage"
      schemaData={data.seo.seo.seo_schema}
      conicalUrl={fullUrl}
      faqs={data?.faq}
    >
      <AboutBanner
        heading={data.banner.heading}
        image={data.banner.image}
        videolink={data.banner.videolink}
        videofile={data.banner.videofile}
      />
      <AboutEdutechIndustry details={data.aboutdetails.details as []} />
      <AboutOurStory
        heading={data.ourstory.heading}
        events={data.ourstory.events as []}
      />
      <VissionMission items={data.visionandmission.items as []} />
      <FounderMassege
        thumbanailleft={data.founder_section.left_image}
        thumbanailright={data.founder_section.right_image}
        videourlleft={data.founder_section.video_link_left}
        videourright={data.founder_section.video_link_right}
        ctaLink={data.founder_section.cta_url}
        ctaName={data.founder_section.cta_label}
        title={data.founder_section.heading}
        description={data.founder_section.founder_short_description}
        leftImg={data.founder_section.image}
        rightImg={data.founder_section.image_founder}
      />
      <PartnersLogos
        heading={data.academeic_section.heading}
        Logos={data.academeic_section.partners}
      />
      <CarrerCouselling
        heading={data.aboutexperience.heading}
        subheading={data.aboutexperience.subheading}
        experience_data={data.aboutexperience.experience_data as []}
      />
      <AboutMaximize
        image={data.bannercard.image}
        heading={data.bannercard.heading}
        ctalinktext={data.bannercard.ctalinktext}
        ctaurl={data.bannercard.ctaurl}
      />
      <AboutCorporatePartners
        heading={data.corporate_partners.heading}
        partners={data.corporate_partners.partners as []}
      />
      <AwardsRecognitions
        awards_heading={data.award_section.awards_heading}
        short_description={data.award_section.short_description}
        award_posts={data.award_section.award_posts as []}
      />
      <MakingHeadlines
        heading={data.education_cards.heading}
        jaro_educations_cards={data.education_cards.jaro_educations_cards as []}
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
      <section id="redirect-to-form">
        <AssistanceForm
          heading={data.need_assistace.heading}
          short_description={data.need_assistace.short_description}
          timing={data.need_assistace.timing}
          image={data.need_assistace.image}
          cards={data.need_assistace.cards as []}
          checkboxs_data={data.need_assistace.checkboxs_data as []}
          city_dropdown={data.need_assistace.city_dropdown as []}
        />
      </section>
      <CustomGoogleMap locationsData={data.map_section} />
    </MetaSeo>
  );
};

export default AboutUS;
