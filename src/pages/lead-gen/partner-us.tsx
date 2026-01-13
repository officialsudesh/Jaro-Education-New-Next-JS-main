import React from "react";
import MetaSeo from "@/layout/metaSeo";
import { CorporateInquiryProps } from "@/type/corporateinquiryinterface";
import PartnerUsForm from "@/components/lead-gen/partner-us";

export async function getServerSideProps() {
  try {
    const showData = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_API_URL}page/lead-gen-partner-with-us`,
      {
        method: "POST",
      }
    );
    const PartnerData = await showData.json();
    return {
      props: { PartnerData, fallback: false },
    };
  } catch (error) {
    return { props: { error: error } };
  }
}

const LoginPage: React.FC<{ PartnerData: CorporateInquiryProps }> = ({
  PartnerData,
}) => {
  const data = PartnerData.data;
  return (
    <MetaSeo
      title={"JE | Lead-Gen Partner With Us "}
      description={"JE | Lead-Gen Partner With Us"}
    >
      <PartnerUsForm
        title={data.banner.title}
        description={data.banner.description}
        image={data.banner.image}
        query_assistance={data.banner.query_assistance}
        working_hours={data.banner.working_hours}
        contact_info={data.banner.contact_info as []}
        checkboxes={data.banner.checkboxes as []}
        leadgen_form_data={{
          country: data.banner.leadgen_form_data.country,
          citys: data.banner.leadgen_form_data.citys,
          universitys: data.banner.leadgen_form_data.universitys,
          programes: data.banner.leadgen_form_data.programes,
        }}
      />
    </MetaSeo>
  );
};

export default LoginPage;
