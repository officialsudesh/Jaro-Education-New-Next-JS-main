import React from "react";
import MetaSeo from "@/layout/metaSeo";
import PrivacyBanner from "@/components/privacy-policy/banner";
import PrivacyPolicyContents from "@/components/privacy-policy/privacy-contents";
import { PrvacyProps } from "@/type/privacyinterface";
import PrivacyTalkToUs from "@/components/privacy-policy/talk-to-us";
import { GetServerSidePropsContext } from "next";

type PrvacyPolicyProps = {
  privacyData: PrvacyProps;
  fullUrl: string;
};

export async function getServerSideProps(ctx: GetServerSidePropsContext) {
  try {
    const showData = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_API_URL}privacy-policy`,
      {
        method: "POST",
      },
    );
    const privacyData = await showData.json();
    const host = ctx.req.headers.host;
    const protocol = "https";
    const fullUrl = `${protocol}://${host}${ctx.resolvedUrl}`;
    return {
      props: { privacyData, fullUrl, fallback: false },
    };
  } catch (error) {
    return { props: { error: error } };
  }
}

const PrivacyPolicy: React.FC<PrvacyPolicyProps> = ({
  privacyData,
  fullUrl,
}) => {
  const data = privacyData.data;
  return (
    <MetaSeo
      title={data.seo.seo.seo_title}
      description={data.seo.seo.seo_description}
      keywords={data.seo.seo.seo_description}
      type="PrivacyPolicy"
      schemaData={data.banner.heading}
      conicalUrl={fullUrl}
    >
      <PrivacyBanner image={data.banner.image} heading={data.banner.heading} />
      <PrivacyPolicyContents content={data.privacycontent.content} />
      <PrivacyTalkToUs
        form_heading={data.form_section.form_heading}
        form_description={data.form_section.form_description}
        timing={data.form_section.timing}
        list={data.form_section.list as []}
      />
    </MetaSeo>
  );
};

export default PrivacyPolicy;
