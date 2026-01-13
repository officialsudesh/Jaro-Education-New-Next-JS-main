import React from "react";
import MetaSeo from "@/layout/metaSeo";
import { CorporateInquiryProps } from "@/type/corporateinquiryinterface";
import CorporateInquiryForm from "@/components/lead-gen/corporate-inquiry";

export async function getServerSideProps() {
  try {
    const showData = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_API_URL}page/lead-gen-corporate-inquiry`,
      {
        method: "POST",
      }
    );
    const InquiryData = await showData.json();
    return {
      props: { InquiryData, fallback: false },
    };
  } catch (error) {
    return { props: { error: error } };
  }
}

const LoginPage: React.FC<{ InquiryData: CorporateInquiryProps }> = ({
  InquiryData,
}) => {
  const data = InquiryData.data;
  console.log(data, "datadatadatadata");
  return (
    <MetaSeo
      title={"JE | Lead-Gen Corporate Inquiry "}
      description={"JE | Lead-Gen Corporate Inquiry"}
    >
      <CorporateInquiryForm
        title={data.banner.title}
        description={data.banner.description}
        image={data.banner.image}
        query_assistance={data.banner.query_assistance}
        working_hours={data.banner.working_hours}
        contact_info={data.banner.contact_info as []}
        checkboxes={data.banner.checkboxes as []}
        leadgen_form_data={data.banner.leadgen_form_data}
      />
    </MetaSeo>
  );
};

export default LoginPage;
