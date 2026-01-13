import BannerVideo from "@/components/JaroConnect/Banner";
// import Breadcrumbs from "@/components/JaroConnect/Breadcrumbs";
import DownloadAppVideo from "@/components/JaroConnect/DownloadApp";
import EventsCard from "@/components/JaroConnect/Events";
import GlobalVision from "@/components/JaroConnect/GlobalVision";
import HeroContent from "@/components/JaroConnect/HeroContent";
import {JaroConnectData} from "../type/jaro-connect";
import AdvanceProfessionally from "@/components/JaroConnect/AdvanceProfessionally";
import SlickSliderDemo from "@/components/satisfied-slider/SlickSliderDemo";
// import NeedAssistance from "@/components/homepage/need-assistance";
import CorporateValue from "@/components/corporate-connect/corporate-value";
import Placements from "@/components/JaroConnect/Placement";
import EarnRewards from "@/components/course-details/earnRewards";
import MetaSeo from "@/layout/metaSeo";
import NeedAssistance from "@/components/homepage/need-assistance";
import {GetServerSidePropsContext} from "next";

type JaroConnectProps = {
  JaroConnectData: JaroConnectData;
  fullUrl: string;
};
// export interface JaroConnectProps {
//   JaroConnectData: JaroConnectData;
// }

const JaroConnect: React.FC<JaroConnectProps> = ({
  JaroConnectData,
  fullUrl,
}) => {
  if (!JaroConnectData || !JaroConnectData.data) {
    return null;
  }
  const {
    banner,
    about,
    slider,
    playstore,
    event,
    empsvaladds,
    testimonial_section,
    filter_list,
    job_listing,
    referandearn,
    form_content,
  } = JaroConnectData.data;
  return (
    <MetaSeo
      title={JaroConnectData.data.seo.seo.seo_title}
      description={JaroConnectData.data.seo.seo.seo_description}
      keywords={JaroConnectData.data.seo.seo.seo_description}
      schemaData={
        JaroConnectData.data.banner.heading +
        JaroConnectData.data.banner.description
      }
      conicalUrl={fullUrl}
      faqs={JaroConnectData.data.faq}>
      {/* <Breadcrumbs /> */}
      <BannerVideo
        heading={banner.heading}
        description={banner.description}
        explore_text={banner.explore_text}
        faq_cta={banner.faq_cta}
        explore_url={banner.explore_url}
        faq_cta_url={banner.faq_cta_url}
        video_link={banner.video_link}
      />
      <HeroContent
        headingabout={about.headingabout}
        description={about.description}
      />
      <AdvanceProfessionally slider={slider} />
      <GlobalVision tags={slider.tags as []} />
      <DownloadAppVideo
        heading_play={playstore.heading_play}
        description_play={playstore.description_play}
        play_store_link={playstore.play_store_link}
        apple_store_link={playstore.apple_store_link}
        baground_video={playstore.baground_video}
      />
      <EventsCard heading={event.heading} eventlist={event.eventlist} />

      <Placements filter_list={filter_list} job_listing={job_listing} />

      <div className="jar-spacing-60">
        <CorporateValue
          heading={empsvaladds.heading}
          subheading={empsvaladds.subheading}
          emps_vals_add={empsvaladds.emps_vals_add as []}
          jaro_clients_logs={empsvaladds.jaro_clients_logs as []}
        />
      </div>
      <SlickSliderDemo satisfiedData={testimonial_section} />

      <EarnRewards
        heading={referandearn.heading}
        subheading={referandearn.subheading}
        image={referandearn.image}
        cta_text={referandearn.cta_text}
        cta_url={referandearn.cta_url}
      />

      <NeedAssistance
        heading={form_content.heading}
        description={form_content.description}
        timing={form_content.timing}
        form_data={form_content.form_data as []}
        terms={form_content.terms as []}
        image_one={form_content.image_one}
        image_two={form_content.image_two}
        image_three={form_content.image_three}
        image_four={form_content.image_four}
        image_five={form_content.image_five}
        image_six={form_content.image_six}
        image_seven={form_content.image_seven}
        image_eight={form_content.image_eight}
        image_nine={form_content.image_nine}
        city_dropdown={form_content.city_dropdown as []}
      />
    </MetaSeo>
  );
};

// export async function getServerSideProps() {
//   try {
//     const showData = await fetch(
//       `${process.env.NEXT_PUBLIC_BASE_API_URL}jaroconnect`,
//       {
//         method: "POST",
//       }
//     );
//     const JaroConnectData = await showData.json();
//     if (!JaroConnectData || !JaroConnectData.data) {
//       return { props: { error: "Invalid API response" } };
//     }
//     return {
//       props: { JaroConnectData, fallback: false },
//     };
//   } catch (error) {
//     return { props: { error: error } };
//   }
// }

export async function getServerSideProps(ctx: GetServerSidePropsContext) {
  try {
    const showData = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_API_URL}jaroconnect`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({}),
      }
    );

    // Check if the response status is OK (2xx)
    if (!showData.ok) {
      throw new Error(`Failed to fetch data, status: ${showData.status}`);
    }

    const JaroConnectData = await showData.json();
    const host = ctx.req.headers.host;
    const protocol = "https";
    const fullUrl = `${protocol}://${host}${ctx.resolvedUrl}`;

    if (!JaroConnectData || !JaroConnectData.data) {
      return {props: {error: "Invalid API response"}};
    }

    return {
      props: {JaroConnectData, fullUrl, fallback: false},
    };
  } catch (error) {
    console.error("Error fetching JaroConnect data:", error);
    return {
      props: {
        error: error instanceof Error ? error.message : "An error occurred",
      },
    };
  }
}
export default JaroConnect;
