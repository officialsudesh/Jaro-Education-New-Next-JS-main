import ContentnTalkUs from "@/components/student-greivance/content-n-talk-is";
import StudentsGHero from "@/components/student-greivance/hero";
import MetaSeo from "@/layout/metaSeo";
import {GetServerSidePropsContext} from "next";
interface lstArr {
  content: string;
  heading: string;
}
interface studentGprops {
  data: {
    seo: {
      title: string;
      seo: {
        seo_title: string;
        seo_description: string;
        seo_schema: string;
      };
    };
    banner: {
      catbanner: string;
      ctabannerurl: string;
      description: string;
      heading: string;
      image: string;
    };
    bodycontent: {
      content: string;
    };
    form_section: {
      form_description: string;
      form_heading: string;
      list: lstArr[];
      submit_cta: string;
      submit_url: string;
      timing: string;
    };
  };
}

type studentPageProps = {
  studentData: studentGprops;
  fullUrl: string;
};

const StudentGrievence: React.FC<studentPageProps> = ({
  studentData,
  fullUrl,
}) => {
  // const [show, setShow] = useState(false);
  return (
    <>
      {studentData && (
        <MetaSeo
          title={studentData.data.seo.seo.seo_title || "Student Help Desk"}
          description={
            studentData.data.seo.seo.seo_description || "Student Help Desk"
          }
          keywords={studentData.data.seo.seo.seo_description}
          schemaData={studentData.data.seo.seo.seo_title}
          conicalUrl={fullUrl}>
          <StudentsGHero
            heroImg={studentData.data.banner.image}
            description={studentData.data.banner.description}
            heading={studentData.data.banner.heading}
            ctaLink={studentData.data.banner.ctabannerurl}
            ctaText={studentData.data.banner.catbanner}
          />

          <ContentnTalkUs
            content={studentData.data.bodycontent.content}
            heading={studentData.data.form_section.form_heading}
            short_description={studentData.data.form_section.form_description}
            timing={studentData.data.form_section.timing}
            listArr={studentData.data.form_section.list as []}
            ctaLink={studentData.data.form_section.submit_url}
            ctaText={studentData.data.form_section.submit_cta}
          />
        </MetaSeo>
      )}
    </>
  );
};
export default StudentGrievence;

export async function getServerSideProps(ctx: GetServerSidePropsContext) {
  try {
    const showData = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_API_URL}student_help_desk`,
      {method: "POST"}
    );

    if (!showData.ok) {
      throw new Error("Failed to fetch data");
    }

    const studentData = await showData.json();

    if (!studentData || Object.keys(studentData).length === 0) {
      return {
        notFound: true,
      };
    }

    const host = ctx.req.headers.host;
    const protocol = "https";
    const fullUrl = `${protocol}://${host}${ctx.resolvedUrl}`;

    return {
      props: {studentData, fullUrl},
    };
  } catch (error) {
    console.error("Server error:", error);

    return {
      redirect: {
        destination: "/error",
        permanent: false,
      },
    };
  }
}
