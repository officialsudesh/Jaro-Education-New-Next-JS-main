import BannerDemand from "@/components/in-demand-course/Banner";
import {GetServerSideProps, GetServerSidePropsContext} from "next";
import {indemProps} from "@/type/in-demand-course";
import ElevateCareer from "@/components/course-details/elevateCareer";
import CourseDetailsList from "@/components/course-details/courseDetails";
import KeyHighlights from "@/components/course-details/keyHighlights";
import Criticalskill from "@/components/in-demand-course/criticalskills/critical-skill";
import Morecoursetabs from "@/components/in-demand-course/morecoursetabs/more-course-tabs";
import Salaryprofile from "@/components/in-demand-course/salaryprofile/salaryprofile";
import Yourpath from "@/components/in-demand-course/yourpath/yourpath";
import ConfusedStill from "@/components/course-details/confusedStill";
import WhyJaro from "@/components/course-details/whyjaro";
import Possiblepaths from "@/components/in-demand-course/poosiblepaths/possiblepaths";
import SlickSliderDemo from "@/components/satisfied-slider/SlickSliderDemo";
import FAQ from "@/components/course-details/FAQ";
import Syllabus from "@/components/course-details/syllabus";
import ExploreUniversities from "@/components/university-detail/exploreUniversities";
import Onlinemba from "@/components/trending-course/online-mba/onlinemba";
import MetaSeo from "@/layout/metaSeo";
// import Admission from "@/components/course-details/admission";
import FeeStructure from "@/components/course-details/FeeStructure";
import CareerCertificate from "@/components/course-details/careerCertificate";
import FacultySlider from "@/components/course-details/courseFaculty";
import CohortComposition from "@/components/course-details/cohortComposition";
import GrowthOutcome from "@/components/course-details/growthOutcome";
import EarnRewards from "@/components/course-details/earnRewards";
import LatestNews from "@/components/homepage/latest-news";
import CorporateValue from "@/components/corporate-connect/corporate-value";
// import { ScrollSectionBase } from "@/type/courseDetails";
import StickyNav from "@/components/stickyNav";
import useStickyNav from "@/hooks/useStickyNav";
import About from "@/components/university-detail/about";
import AdmissionEditorData from "@/components/university-detail/admission";
import NotableSwiper from "@/components/university-detail/notable-aluminus";
import Admission from "@/components/course-details/admission";
import {useRouter} from "next/router";
import {useEffect} from "react";

export const getServerSideProps: GetServerSideProps = async (
  ctx: GetServerSidePropsContext
) => {
  const {universitydetail} = ctx.query;
  const slug = Array.isArray(universitydetail)
    ? universitydetail[0]
    : universitydetail || "index";

  const baseUrl = process.env.NEXT_PUBLIC_BASE_API_URL;

  const urls = [
    // `${baseUrl}pages/${slug}`,
    `${baseUrl}university-detail/${slug}`,
    // ` ${baseUrl}free-courses-detail/${slug}`,
    // "https://cms.jaro.in/wp-json/api/free-courses-detail/online-bcom-degree-programme",
  ];

  try {
    let corsesDetailsData: indemProps | null = null;

    for (const url of urls) {
      const res = await fetch(url, {method: "POST"});

      if (res.ok) {
        corsesDetailsData = await res.json();
        break;
      }
    }

    if (!corsesDetailsData) {
      return {notFound: true};
    }
    const host = ctx.req.headers.host;
    const protocol = "https";
    const fullUrl = `${protocol}://${host}${ctx.resolvedUrl}`;
    return {
      props: {
        corsesDetailsData,
        fullUrl,
      },
    };
  } catch (error) {
    console.error("Error fetching details:", error);
    return {
      redirect: {
        destination: "/error",
        permanent: false,
      },
    };
  }
};
interface CoursesDetailsProps {
  corsesDetailsData: indemProps | null;
  fullUrl: string;
}

const CoursesDetails: React.FC<CoursesDetailsProps> = ({
  corsesDetailsData,
  fullUrl,
}) => {
  const data = corsesDetailsData?.data;
  const router = useRouter();
  useEffect(() => {
    if (!data || data.status === 404 || data.status === 500) {
      router.push("/404");
    }
  }, [data, router]);
  // console.log(data, corsesDetailsData, "datawefgb");
  // Getting Scroll nav item here dynamically
  const slugify = (text: string) =>
    text
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]+/g, "")
      .replace(/--+/g, "-")
      .trim();

  const dynamicNavItems = Object.entries(data || {})
    .map(([, section]) => {
      // Recursive function to find scrolltitle
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      function findScrollTitle(obj: any): string | null {
        if (!obj || typeof obj !== "object") return null;

        if (
          typeof obj.scrolltitle === "string" &&
          obj.scrolltitle.trim() !== ""
        ) {
          return obj.scrolltitle;
        }

        for (const key of Object.keys(obj)) {
          const result = findScrollTitle(obj[key]);
          if (result) return result;
        }

        return null;
      }

      const scrolltitle = findScrollTitle(section);
      if (!scrolltitle) return null;

      return {
        id: slugify(scrolltitle),
        stickytitle: scrolltitle,
      };
    })
    .filter((item): item is {id: string; stickytitle: string} => item !== null);

  const {bannerRef, isSticky, activeSection, scrollToSection} =
    useStickyNav(dynamicNavItems);

  // const { bannerRef, isSticky, activeSection, scrollToSection } =
  //   useStickyNav(dynamicNavItems);

  if (!data || data?.status === 404) {
    return (
      <div>
        <p>This course is not available or failed to load data.</p>
      </div>
    );
  }

  // End
  // Safely extract university data
  const universitysArray = Array.isArray(data.universitys)
    ? data.universitys
    : [];

  const university_1 = universitysArray.find(
    (uni) => uni.layout === "universitys_1"
  );
  const university_2 = universitysArray.find(
    (uni) => uni.layout === "universitys_2"
  );

  interface LayoutItem {
    layout: string;
    [key: string]: unknown;
  }

  interface PageData {
    layout?: string[] | Record<string, string>;
    [key: string]: unknown;
  }

  const extractLayouts = (data: PageData): string[] => {
    const layouts = new Set<string>();

    // Handle top-level layout array or object
    if (Array.isArray(data.layout)) {
      data.layout.forEach((item) => {
        if (typeof item === "string") {
          layouts.add(item);
        }
      });
    } else if (typeof data.layout === "object" && data.layout !== null) {
      Object.values(data.layout).forEach((value) => {
        if (typeof value === "string") {
          layouts.add(value);
        }
      });
    }

    // Traverse all keys to find nested layouts
    for (const key in data) {
      if (!Object.prototype.hasOwnProperty.call(data, key)) continue;

      const val = data[key];

      if (Array.isArray(val)) {
        val.forEach((item) => {
          if (typeof item === "object" && item !== null && "layout" in item) {
            const layoutValue = (item as LayoutItem).layout;
            if (typeof layoutValue === "string") {
              layouts.add(layoutValue.toLowerCase());
            }
          }
        });
      } else if (typeof val === "object" && val !== null && "layout" in val) {
        const layoutValue = (val as LayoutItem).layout;
        if (typeof layoutValue === "string") {
          layouts.add(layoutValue);
        }
      }
    }

    return Array.from(layouts);
  };

  const layout = extractLayouts(data);
  console.log(layout, "layout");

  console.log(dynamicNavItems, layout, "layoutdynamicNavItemsdynamicNavItems");
  const renderComponent = (key: string) => {
    switch (key) {
      case "banner":
        return (
          data?.banner && (
            <section ref={bannerRef}>
              {data?.banner && (
                <div id={slugify(data?.banner.scrolltitle || "")}>
                  <BannerDemand
                    title={data.banner.title || data.title}
                    syllabus_text={data.banner.syllabus_text}
                    syllabus_pdf={data.banner.syllabus_pdf}
                    subtitle={data.banner.subtitle}
                    logoSrc={data.banner.image_university}
                    rating={data.banner.rating || 3.5}
                    watch_video={data.banner.watch_video}
                    watch_video_link={data.banner.watch_video_link}
                    author_icons={data.banner.author_icons}
                    enrolled_members_count={data.banner.enrolled_members_count}
                    enquiry_contact_detail={data.banner.enquiry_contact_detail}
                    form_image={data.banner.form_image}
                    description={data.banner.description || data.content}
                    image_university={data.banner.image_university}
                    courseformdata={data.courseformdata}
                  />
                </div>
              )}
            </section>
          )
        );
      case "notablealuminus":
        return (
          data?.notablealuminus && (
            <section
              className="pb-0 jar-mob-pb0"
              id={slugify(data?.notablealuminus.scrolltitle || "")}>
              <NotableSwiper
                cards={data?.notablealuminus.cards}
                heading={data?.notablealuminus.heading}
              />
            </section>
          )
        );
      case "coursedetails":
        return (
          data?.coursedetails && (
            <div id={slugify(data?.coursedetails.scrolltitle || "")}>
              <CourseDetailsList details={data.coursedetails.details} />
            </div>
          )
        );
      case "overview":
        return (
          data?.overview && (
            <section
              id={slugify(data.overview.scrolltitle || "")}
              className="jar-spacing-80 courseHighlight">
              <div className="leftgradient h-100"></div>
              <div className="rightgradient h-100"></div>
              <ElevateCareer
                titletext={data.overview.heading}
                description={data.overview.description}
                cards={data.overview.data}
              />
            </section>
          )
        );
      case "keyheighlights":
        return (
          data?.keyheighlights && (
            <section
              id={slugify(data.keyheighlights.scrolltitle || "")}
              className=" pt-0 mb-md-5">
              <KeyHighlights
                heading={data.keyheighlights.heading}
                short_description={data.keyheighlights.short_description}
                description={data.keyheighlights.description}
                image={data.keyheighlights.image}
              />
            </section>
          )
        );
      case "skillstags":
        return (
          data?.skillstags && (
            <section
              className="secPad"
              id={slugify(data.skillstags.scrolltitle || "")}>
              <Criticalskill
                heading={data.skillstags.heading}
                tags={data.skillstags.tags}
              />
            </section>
          )
        );
      case "semesterstabs":
        return (
          data?.semesterstabs && (
            <section
              id={slugify(data.semesterstabs.scrolltitle || "")}
              className="courseSyllabusBreakdown jar-spacing-80 pt-md-5">
              <Syllabus
                semesterstabscontent={data.semesterstabs.semesterstabscontent}
                heading={data.semesterstabs.heading}
              />
            </section>
          )
        );
      case "pathforprofessional":
        return (
          data?.pathforprofessional && (
            <section
              className="secPad"
              id={slugify(data.pathforprofessional.scrolltitle || "")}>
              <Yourpath
                heading={data.pathforprofessional.heading}
                cards={data.pathforprofessional.cards}
              />
            </section>
          )
        );
      case "salaryprofile":
        return (
          data?.salaryprofile && (
            <section
              className="secPad"
              id={slugify(data.salaryprofile.scrolltitle || "")}>
              <Salaryprofile
                heading={data.salaryprofile.heading}
                salarys={data.salaryprofile.salarys}
              />
            </section>
          )
        );
      case "universitytabs":
        return (
          data?.universitytabs && (
            <section
              className="secPad"
              id={slugify(data.universitytabs.scrolltitle || "")}>
              <Morecoursetabs
                tabstaxonomy={data.universitytabs.tabstaxonomy}
                heading={data.universitytabs.heading}
                cta_text={data.universitytabs.viewlinktext}
                cta_url={data.universitytabs.viewurl}
                viewlinktext={data.universitytabs.viewlinktext}
                viewurl={data.universitytabs.viewurl}
                duration_years={data.universitytabs.duration_years}
              />
            </section>
          )
        );
      case "jarochoose":
        return (
          data?.jarochoose && (
            <section
              className="jar-spacing-80 pt-0"
              id={slugify(data.jarochoose.scrolltitle || "")}>
              <WhyJaro
                logo={data.jarochoose.logo}
                heading={data.jarochoose.heading}
                scrolltitle={""}
              />
            </section>
          )
        );
      case "carrerpaths":
        return (
          data?.carrerpaths && (
            <section
              className="secPad"
              id={slugify(data.carrerpaths.scrolltitle || "")}>
              <Possiblepaths
                heading={data.carrerpaths.heading}
                points={data.carrerpaths.points}
              />
            </section>
          )
        );
      case "testimonial_section":
        return (
          data?.testimonial_section && (
            <div id={slugify(data.testimonial_section.scrolltitle || "")}>
              <SlickSliderDemo satisfiedData={data.testimonial_section} />
            </div>
          )
        );
      case "referandearn":
        return (
          data.referandearn && (
            <section id={slugify(data.referandearn.scrolltitle || "")}>
              <EarnRewards
                heading={data.referandearn.heading}
                subheading={data.referandearn.subheading}
                image={data.referandearn.image}
                cta_text={data.referandearn.cta_text}
                cta_url={data.referandearn.cta_url}
              />
            </section>
          )
        );
      case "confused":
        return (
          data?.confused && (
            <section
              className="secPad"
              id={slugify(data.confused.scrolltitle || "")}>
              <ConfusedStill
                heading_still={data.confused.heading_still}
                short_still={data.confused.short_still}
                image={data.confused.image}
                cta_url_still={data.confused.cta_url_still}
                cta_text_still={data.confused.cta_text_still}
              />
            </section>
          )
        );
      case "news_section":
        return (
          data?.news_section && (
            <section id={slugify(data.news_section.scrolltitle || "")}>
              <LatestNews
                heading={data.news_section.heading}
                news_posts={data.news_section.news_posts}
              />
            </section>
          )
        );

      case "about_layout":
        return (
          data?.about_layout && (
            <section
              className="jar-spacing-80 pt-4"
              id={slugify(data?.about_layout.scrolltitle || "")}>
              <About
                heading={data?.about_layout.heading}
                description={data?.about_layout.description || ""}
                image={data?.about_layout.image}
                video_link={data?.about_layout.video_link}
              />
            </section>
          )
        );

      case "processcircles":
        return (
          data?.processcircles && (
            <section
              id={slugify(data?.processcircles.scrolltitle || "")}
              className="courseAdmissionProcess mb-5 pb-md-3">
              <AdmissionEditorData
                pheading={data?.processcircles.heading || ""}
                circles={data?.processcircles.circles}
                heading={""}
                short_description={""}
                editordata={{
                  heading: "",
                  description: "",
                  scrolltitle: "",
                }}
              />
            </section>
          )
        );

      case "admission_editor":
        return (
          data?.admission_editor && (
            <section id={slugify(data?.admission_editor.scrolltitle || "")}>
              <AdmissionEditorData
                heading={data?.admission_editor.heading || ""}
                description={data?.admission_editor.description || ""}
                short_description={""}
                pheading={""}
                circles={[]}
                editordata={{
                  heading: "",
                  description: "",
                  scrolltitle: "",
                }}
              />
            </section>
          )
        );

      case "admission":
        return (
          data?.admission && (
            <section id={slugify(data?.admission.scrolltitle || "")}>
              <AdmissionEditorData
                heading={data?.admission?.heading || ""}
                short_description={data?.admission?.short_description || ""}
                description={data?.admission?.description || ""}
                pheading={""}
                circles={[]}
                editordata={{
                  heading: "",
                  description: "",
                  scrolltitle: "",
                }}
              />
            </section>
          )
        );

      case "admission_leftimage":
        return (
          data.admission_leftimage &&
          data.admission_leftimage.map((itm, ind) => (
            <>
              <section
                key={ind}
                className=" pt-0 admissionComponent"
                id={slugify(itm.scrolltitle || "")}>
                <Admission
                  heading={itm.heading}
                  short_description={itm.short_description}
                  image={itm.image}
                  description={itm.description}
                  pheading={""}
                  circles={[]}
                />
              </section>
            </>
          ))
        );

      case "empsvaladds":
        return (
          data?.empsvaladds && (
            <div id={slugify(data.empsvaladds.scrolltitle || "")}>
              <CorporateValue
                heading={data.empsvaladds.heading}
                subheading={data.empsvaladds.subheading}
                emps_vals_add={data.empsvaladds.emps_vals_add as []}
                jaro_clients_logs={data.empsvaladds.jaro_clients_logs as []}
              />
            </div>
          )
        );
      case "university_1":
        return (
          university_1 && (
            <section id={slugify(university_1.scrolltitle || "")}>
              <ExploreUniversities
                coursescard={university_1.courses}
                heading={university_1.heading}
                cta_link_text={university_1.cta_link_text}
                cta_url={university_1.cta_url}
              />
            </section>
          )
        );
      case "university_2":
        return (
          university_2 && (
            <section id={slugify(university_2.scrolltitle || "")}>
              <ExploreUniversities
                coursescard={university_2.courses}
                heading={university_2.heading}
                cta_link_text={university_2.cta_link_text}
                cta_url={university_2.cta_url}
              />
            </section>
          )
        );
      case "feestructure":
        return (
          data.feestructure && (
            <section
              className="jar-spacing-80 pt-0 px-2 px-md-0"
              id={slugify(data.feestructure.scrolltitle || "")}>
              <FeeStructure
                heading={data.feestructure.heading}
                structure_image={data.feestructure.structure_image}
                list={data.feestructure.list}
                feestructure_card={data.feestructure.feestructure_card}
              />
            </section>
          )
        );
      case "instalmentfeestructure":
        return (
          data.instalmentfeestructure && (
            <section
              className="jar-spacing-80 instalmentFeestructure pt-0 px-2 px-md-0"
              id={slugify(data.instalmentfeestructure.scrolltitle || "")}>
              <FeeStructure
                heading={data.instalmentfeestructure.heading}
                structure_image={data.instalmentfeestructure.structure_image}
                list={data.instalmentfeestructure.list}
                feestructure_card={
                  data.instalmentfeestructure.feestructure_card
                }
              />
            </section>
          )
        );
      case "facultys":
        return (
          data.facultys && (
            <section
              id={slugify(data.facultys.scrolltitle || "")}
              className="jar-spacing-80 pt-4 pt-md-5">
              <FacultySlider
                heading={data.facultys.heading}
                posts={data.facultys.posts}
              />
            </section>
          )
        );
      case "composition":
        return (
          data.composition && (
            <div id={slugify(data.composition.scrolltitle || "")}>
              <CohortComposition
                heading={data.composition.heading}
                expcontent={data.composition.expcontent}
              />
            </div>
          )
        );
      case "careergrowth":
        return (
          data.careergrowth && (
            <div id={slugify(data.careergrowth.scrolltitle || "")}>
              <Onlinemba
                heading={data.careergrowth.heading}
                careers={data.careergrowth.careers}
              />
            </div>
          )
        );
      case "certificate":
        return (
          data.certificate && (
            <section id={slugify(data.certificate.scrolltitle || "")}>
              <CareerCertificate
                heading={data.certificate.heading}
                certificate={data.certificate.certificate}
                description={data.certificate.description}
                cta_url={data.certificate.cta_url}
                cta_text={data.certificate.cta_text}
              />
            </section>
          )
        );
      case "jobopportunity":
        return (
          data.jobopportunity && (
            <section
              className="jar-spacing-80 pt-4 pt-md-0"
              id={slugify(data.jobopportunity.scrolltitle || "")}>
              <GrowthOutcome
                heading={data.jobopportunity.heading}
                growthData={data.jobopportunity.growthData}
                listheading={data.jobopportunity.listheading}
                highlights={
                  data.jobopportunity.list?.map((item) => item.listitem) || []
                }
              />
            </section>
          )
        );
      case "faqs":
        return data.faq && FAQ ? (
          <div className="secPad" id={slugify(data.faq.scrolltitle || "")}>
            <FAQ
              heading_faq={data.faq.heading_faq}
              sub_heading_faq={data.faq.sub_heading_faq}
              cards={data.faq.cards}
            />
          </div>
        ) : (
          <p>Loading...</p>
        );

      default:
        break;
    }
  };
  const seoData = corsesDetailsData.data.seo.seo || {};
  return (
    <MetaSeo
      title={seoData.seo_title}
      description={seoData.seo_description}
      keywords={seoData.seo_description}
      schemaData={corsesDetailsData.data.title + corsesDetailsData.data.content}
      faqs={corsesDetailsData.data.faq}
      articleData={{
        headline: corsesDetailsData.data.banner.title,
        image: corsesDetailsData.data?.banner.image_university,
      }}
      conicalUrl={fullUrl}>
      <>
        {layout.map((key) => (
          <>
            {renderComponent(key)}
            {key === "coursedetails" ||
              (key === "banner" && dynamicNavItems.length > 0 && (
                <StickyNav
                  navItems={dynamicNavItems}
                  isSticky={isSticky || true}
                  activeSection={activeSection}
                  scrollToSection={() => scrollToSection}
                />
              ))}
          </>
        ))}
      </>
    </MetaSeo>
  );
};

export default CoursesDetails;
