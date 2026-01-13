import React from "react";
import MetaSeo from "@/layout/metaSeo";
import StudentSupportForm from "@/components/lead-gen/student-support";
import { StudentSupportFormProps } from "@/type/student-support";

export async function getServerSideProps() {
  try {
    const showData = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_API_URL}page/lead-gen-student-support`,
      {
        method: "POST",
      }
    );
    const studentData = await showData.json();
    return {
      props: { studentData, fallback: false },
    };
  } catch (error) {
    return { props: { error: error } };
  }
}

const LoginPage: React.FC<{ studentData: StudentSupportFormProps }> = ({
  studentData,
}) => {
  const data = studentData.data;
  return (
    <MetaSeo
      title={"JE | Lead-Gen Student Support "}
      description={"JE | Lead-Gen Student Support "}
    >
      <StudentSupportForm
        title={data.banner.title}
        description={data.banner.description}
        image={data.banner.image}
        query_assistance={data.banner.query_assistance}
        working_hours={data.banner.working_hours}
        contact_info={data.banner.contact_info as []}
        checkboxes={data.banner.checkboxes as []}
        banner={{
          title: "",
          description: "",
          image: "",
          query_assistance: "",
          working_hours: "",
          contactinfo: [],
          checkboxes: [],
          leadgen_form_data: {
            country: [],
            citys: [],
            enquerydomains: [],
            workexperiances: [],
            designations: [],
            departments: [],
            universitys: [],
            programes: [],
            querytype: [],
          },
        }}
      />
    </MetaSeo>
  );
};

export default LoginPage;
