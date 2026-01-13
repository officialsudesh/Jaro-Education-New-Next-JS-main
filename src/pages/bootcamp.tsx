import React from "react";
import MetaSeo from "@/layout/metaSeo";
import {Container} from "react-bootstrap";
import BootcampBanner from "@/components/bootcamp/bootcamp-banner";
import BootcampLearnIndustry from "@/components/bootcamp/bootcamp-industry";
import BootcampKeyhighlights from "@/components/bootcamp/bootcamp-keyhighlights";
import Morecoursetabs from "@/components/in-demand-course/morecoursetabs/more-course-tabs";
import CareerCertificate from "@/components/course-details/careerCertificate";
import VoiceOurBootcamp from "@/components/bootcamp/our-bootcamp";
import FAQ from "@/components/course-details/FAQ";
import {BootcampPageProps} from "@/type/bootcamp";
import {GetServerSidePropsContext} from "next";

type BootcampProps = {
  bootcampData: BootcampPageProps;
  fullUrl: string;
};

export async function getServerSideProps(ctx: GetServerSidePropsContext) {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_API_URL;
    if (!baseUrl) {
      throw new Error("Base API URL is missing");
    }

    const response = await fetch(`${baseUrl}bootcamp`, {
      method: "POST",
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch bootcamp data: ${response.status}`);
    }

    const bootcampData = await response.json();

    const host = ctx.req.headers.host;
    const protocol = "https";
    const fullUrl = `${protocol}://${host}${ctx.resolvedUrl}`;

    return {
      props: {
        bootcampData,
        fullUrl,
        fallback: false,
      },
    };
  } catch (error) {
    console.error("Error in getServerSideProps (bootcamp):", error);

    return {
      redirect: {
        destination: "/error",
        permanent: false,
      },
    };
  }
}

const Bootcamp: React.FC<BootcampProps> = ({bootcampData, fullUrl}) => {
  const data = bootcampData.data;

  // console.log(data.seo.seo, "data.seo.seo");

  return (
    <MetaSeo
      title={data.seo.seo.seo_title}
      description={data.seo.seo.seo_description}
      keywords={data.seo.seo.seo_description}
      schemaData={data?.referalbanner.title}
      faqs={data.faq}
      conicalUrl={fullUrl}>
      <BootcampBanner
        title={data.referalbanner.title}
        shortdescription={data.referalbanner.shortdescription}
        image={data.referalbanner.image}
        cta_text={data.referalbanner.cta_text}
        cta_url={data.referalbanner.cta_url}
        contact_text={data.referalbanner.contact_text}
        contact_url={data.referalbanner.contact_url}
      />
      <BootcampLearnIndustry
        heading={data.learnindustry.heading}
        cards={data.learnindustry.cards as []}
      />
      <BootcampKeyhighlights
        heading={data.keyheighlights.heading}
        short_description={data.keyheighlights.short_description}
        description={data.keyheighlights.description}
        image={data.keyheighlights.image}
      />
      <section className="mb-md-5 pb-md-5">
        <Morecoursetabs
          heading={data.universitytabs.heading}
          cta_text={data.universitytabs.cta_text}
          cta_url={data.universitytabs.cta_url}
          viewlinktext={data.universitytabs.viewlinktext}
          tabstaxonomy={data.universitytabs.tabstaxonomy as []}
          viewurl={data.universitytabs.viewurl}
          duration_years={data.universitytabs.duration_years}
        />
      </section>
      <CareerCertificate
        heading={data.certificate.heading}
        description={data.certificate.description}
        certificate={data.certificate.certificate}
        cta_text={data.certificate.cta_text}
        cta_url={data.certificate.cta_url}
      />
      <VoiceOurBootcamp
        heading={data.voice.heading}
        cards={data.voice.cards as []}
      />
      <section className="secPad">
        <div className="leftgradient"></div>
        <Container className="primary-container">
          <FAQ
            heading_faq={data.faq.heading_faq}
            sub_heading_faq={data.faq.sub_heading_faq}
            cards={data.faq.cards as []}
          />
        </Container>
      </section>
    </MetaSeo>
  );
};

export default Bootcamp;
