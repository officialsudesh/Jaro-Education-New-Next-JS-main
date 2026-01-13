import React from "react";
import MetaSeo from "@/layout/metaSeo";
import LeadGenForm from "@/components/lead-gen/contact-us";
import { LeadGenProps } from "@/type/leadgeninterface";

export async function getServerSideProps() {
  try {
    const showData = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_API_URL}page/lead-gen-contact-us`,
      {
        method: "POST",
      }
    );
    const leadGenData = await showData.json();
    return {
      props: { leadGenData, fallback: false },
    };
  } catch (error) {
    return { props: { error: error } };
  }
}

const LoginPage: React.FC<{ leadGenData: LeadGenProps }> = ({
  leadGenData,
}) => {
  console.log("leadGenData", leadGenData);

  const data = leadGenData.data;
  return (
    <MetaSeo
      title={"JE | Lead-Gen Contact Us"}
      description={"JE | Lead-Gen Contact Us"}
    >
      <LeadGenForm
        title={data?.banner?.title}
        description={data?.banner?.description}
        image={data?.banner?.image}
        query_assistance={data?.banner?.query_assistance}
        working_hours={data?.banner?.working_hours}
        contact_info={data?.banner?.contact_info as []}
        checkboxes={data?.banner?.checkboxes as []}
        leadgen_form_data={data?.banner?.leadgen_form_data}
      />
    </MetaSeo>
  );
};

export default LoginPage;
