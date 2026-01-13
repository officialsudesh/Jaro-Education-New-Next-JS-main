import BannerDemand from "@/components/in-demand-course/Banner";
import { GetServerSideProps, GetServerSidePropsContext } from "next";
import { indemProps } from "@/type/in-demand-course";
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
import { Router, useRouter } from "next/router";
import { useEffect } from "react";
import CourseIframe from "@/components/course-details-iframe";

export const getServerSideProps: GetServerSideProps = async (
  ctx: GetServerSidePropsContext,
) => {
  const { indexslug } = ctx.query;
  const slug = Array.isArray(indexslug) ? indexslug.join('-') : indexslug || "index";

  const {
    utm_source = null,
    utm_medium = null,
    utm_content = null,
    utm_campaign = null,
    utm_keyword = null,
    utm_term = null,
    utm_adgroup = null,
    gclid = null,
  } = ctx.query;

  const utmData = {
    utm_source: Array.isArray(utm_source) ? utm_source[0] : utm_source,
    utm_medium: Array.isArray(utm_medium) ? utm_medium[0] : utm_medium,
    utm_content: Array.isArray(utm_content) ? utm_content[0] : utm_content,
    utm_campaign: Array.isArray(utm_campaign) ? utm_campaign[0] : utm_campaign,
    utm_keyword: Array.isArray(utm_keyword) ? utm_keyword[0] : utm_keyword,
    utm_term: Array.isArray(utm_term) ? utm_term[0] : utm_term,
    utm_adgroup: Array.isArray(utm_adgroup) ? utm_adgroup[0] : utm_adgroup,
    gclid: Array.isArray(gclid) ? gclid[0] : gclid,
  };

  // console.log("Abhijit",utmData);

  const host = ctx.req.headers.host;
  const protocol = "https";
  const fullUrl = `${protocol}://${host}${ctx.resolvedUrl}`;

  const baseUrl = process.env.NEXT_PUBLIC_BASE_API_URL;
  const url = `${baseUrl}courses-detail/${slug}`;

  const hiddenSlugs = [
    "dypatilonlinemba",
    "naveenwithjaro",
    "atke-mat-raho",
    "online-mba",
    "manipal-university-jaipur-online-mba",
    "Sainawithjaro",
    "wns",
    "b2b-sapphirefood",
    "skoda-auto",
    "b2b-altruist",
    "b2b-dtdc",
    "b2b-kalpataru",
    "b2b-inventia",
    "b2b-hdfc",
    "sainawithjaro",
    "jaro-incorp",
    "incorp",
    "first-choice",
    "hamilton-india",
    "jaro-adp",
    "leap",
    "b2b-atpl",
    "b2b-rapido",
    "b2b-rsb-retail-india-ltd",
    "b2b-sutherland",
    "b2b-hcl-tech",
    "b2b-northern-trust",
    "b2b-bfil",
    "b2b-digitide",
    "b2b-iifl",
    "b2b-northern-trus",
    "b2b-test-aditya-birla-sun-life-insurance",
    "bharo-udaan-kamiyabi-ki",
    "bharo-udaan-kamiyabi-ki-mba",
    "b2b-pnb-metlife",
  ];
  const shouldHideHeaderFooter = hiddenSlugs.includes(slug);

  try {
    const res = await fetch(url, { method: "POST" });

    if (!res.ok) throw new Error("Failed to fetch");

    const corsesDetailsData = await res.json();

    if (!corsesDetailsData || Object.keys(corsesDetailsData).length === 0) {
      throw new Error("Empty data returned");
    }

    return {
      props: {
        corsesDetailsData,
        fullUrl,
        utmData,
        hideHeader: shouldHideHeaderFooter,
        hideFooter: shouldHideHeaderFooter,
      },
    };
  } catch (error) {
    console.error("Error in getServerSideProps:", error);

    return {
      redirect: {
        destination: "/500",
        permanent: false,
      },
    };
  }
};

interface CoursesDetailsProps {
  corsesDetailsData: indemProps | null;
  fullUrl: string;
  utmData: {
    utm_source: string | null;
    utm_medium: string | null;
    utm_content: string | null;
    utm_campaign: string | null;
    utm_keyword: string | null;
    utm_term: string | null;
    utm_adgroup: string | null;
    gclid: string | null;
  };
}

const CoursesDetails: React.FC<CoursesDetailsProps> = ({
  corsesDetailsData,
  fullUrl,
  utmData,
}) => {
  const data = corsesDetailsData?.data;
  const router = useRouter();
  useEffect(() => {
    if (!data || data.status === 404 || data.status === 500) {
      router.push("/500");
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
    .filter(
      (item): item is { id: string; stickytitle: string } => item !== null,
    );

  const { bannerRef, isSticky, activeSection, scrollToSection } =
    useStickyNav(dynamicNavItems);

  // console.log(Router);

  if (!data || data.status === 500) {
    return undefined; // Prevent rendering until redirect happens
  }

  // Safely extract university data
  const universitysArray = Array.isArray(data.universitys)
    ? data.universitys
    : [];

  const university_1 = universitysArray.find(
    (uni) => uni.layout === "universitys_1",
  );
  const university_2 = universitysArray.find(
    (uni) => uni.layout === "universitys_2",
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
  // console.log(layout, "layout");

  // console.log(dynamicNavItems, "dynamicNavItemsdynamicNavItems");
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
              id={slugify(data?.notablealuminus.scrolltitle || "")}
            >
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
              className="jar-spacing-80 courseHighlight"
            >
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
              className=" pt-0 mb-md-5"
            >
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
              id={slugify(data.skillstags.scrolltitle || "")}
            >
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
              className="courseSyllabusBreakdown jar-spacing-80 pt-md-5"
            >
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
              id={slugify(data.pathforprofessional.scrolltitle || "")}
            >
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
              id={slugify(data.salaryprofile.scrolltitle || "")}
            >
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
              id={slugify(data.universitytabs.scrolltitle || "")}
            >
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
              id={slugify(data.jarochoose.scrolltitle || "")}
            >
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
              id={slugify(data.carrerpaths.scrolltitle || "")}
            >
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
              id={slugify(data.confused.scrolltitle || "")}
            >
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
              id={slugify(data?.about_layout.scrolltitle || "")}
            >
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
              className="courseAdmissionProcess mb-5 pb-md-3"
            >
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
                className="jar-spacing-60 pt-0 admissionComponent"
                id={slugify(itm.scrolltitle || "")}
              >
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
              id={slugify(data.feestructure.scrolltitle || "")}
            >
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
              id={slugify(data.instalmentfeestructure.scrolltitle || "")}
            >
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
              className="jar-spacing-80 pt-4 pt-md-5"
            >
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
              id={slugify(data.jobopportunity.scrolltitle || "")}
            >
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
      case "iframemarketing":
        return (
          <CourseIframe
            content={data.iframe.content}
            utmFullData={utmData}
            fullUrl={fullUrl}
          />
        );

      default:
        break;
    }
  };
  const seoData = corsesDetailsData.data.seo.seo || {};
  return (
    <MetaSeo
      title={seoData.seo_title || "Jaro Education"}
      description={seoData.seo_description || "Jaro Education"}
      keywords={seoData.seo_description || "Jaro Education"}
      schemaData={seoData.seo_schema || "Jaro Education"}
      conicalUrl={fullUrl}
      type="Course"
      articleData={{
        headline: data?.title || seoData.seo_title,
        image: data?.featured_image,
        author: data?.author,
      }}
      faqs={data.faq}
    >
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
