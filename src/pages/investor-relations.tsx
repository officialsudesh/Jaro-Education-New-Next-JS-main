import React, {useEffect, useState, useRef} from "react";
import CareersSection from "@/components/homepage/career-sec/careerSec";
import AboutJaro from "@/components/investor/AboutJaro";
import JaroEducation from "@/components/investor/AboutJaro/JaroEducation";
import CodePolicy from "@/components/investor/CodePolicy";
import DRHP from "@/components/investor/DRHP";
import FinacialInformation from "@/components/investor/FinacialInforamtion";
import {Container} from "react-bootstrap";
import styles from "@/components/investor/investor.module.scss";
import {InvestorData} from "@/type/counterInterface";
import MetaSeo from "@/layout/metaSeo";
import {GetServerSidePropsContext} from "next";

export interface InvestorConnectProps {
  investorData: InvestorData;
  fullUr: string;
}

const InvestorConnect: React.FC<InvestorConnectProps> = ({
  investorData,
  fullUrl,
}: any) => {
  const [activeSection, setActiveSection] = useState("");
  const [isSticky, setIsSticky] = useState(false);
  const bannerRef = useRef<HTMLDivElement>(null);

  const navItems = [
    {id: "jaroEducation", title: "About Jaro"},
    {id: "financialInfo", title: "Financial Information"},
    {id: "codePolicy", title: "Codes and Policy"},
    {id: "industryReport", title: "Industry Report"},
    {id: "drhp", title: "DRHP"},
  ];

  const handleScroll = () => {
    if (bannerRef.current) {
      const bannerBottom = bannerRef.current.getBoundingClientRect().bottom;
      setIsSticky(bannerBottom <= 0);
    }

    let currentSection = "";
    navItems.forEach((item) => {
      const section = document.getElementById(item.id);
      if (section) {
        const sectionTop = section.offsetTop - 150;
        if (window.scrollY >= sectionTop) {
          currentSection = item.id;
        }
      }
    });

    setActiveSection(currentSection);
  };

  const scrollToSection = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      window.scrollTo({top: section.offsetTop - 100, behavior: "smooth"});
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!investorData || !investorData.data || !investorData.data.video) {
    return null;
  }

  const {video, draftcard, codespolicy, financial, about, board_cards} =
    investorData.data;

  return (
    <MetaSeo
      title={investorData.data.seo.seo.seo_title}
      description={investorData.data.seo.seo.seo_description}
      keywords={investorData.data.seo.seo.seo_description}
      schemaData={investorData.data.seo.seo.seo_schema}
      conicalUrl={fullUrl || "https://www.jaroeducation.com/investor-relations"}
      faqs={investorData.data.faq}>
      <div ref={bannerRef}>
        <CareersSection
          videourl={video.video_url || video.video_file}
          thumbanilImg={video.boost_your_image}
          description={video.career_description}
          cta_name={video.career_cta}
          heading={video.heading}
          ctaLink={video.cta_lable}
        />
      </div>

      <nav
        className={`pt-3 ${styles.stickyNav} ${isSticky ? styles.sticky : ""}`}>
        <Container>
          <ul>
            {navItems.map((item) => (
              <li
                key={item.id}
                className={activeSection === item.id ? styles.active : ""}
                onClick={() => scrollToSection(item.id)}>
                {item.title}
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      <section id="jaroEducation">
        <Container className="jar-mob-p0">
          <JaroEducation
            titletext={about.heading}
            image={about.image}
            counts={about.counts}
            cards={about.cards}
            heading={about.heading}
          />
          {/* imageUrl="/images/investor/logo.svg"  */}

          <AboutJaro cards={board_cards.boardcard} layout="fullwidth" />
        </Container>
      </section>

      <section id="financialInfo" className="pb-md-3">
        <FinacialInformation
          heading={financial.heading}
          subheading={financial.subheading}
          financial_post={financial.financial_post}
        />
      </section>

      <section id="codePolicy" className="jar-spacing-80 pb-2 pb-md-5">
        <CodePolicy
          heading={codespolicy.heading}
          subheading={codespolicy.subheading}
          cta_text={codespolicy.cta_text}
          cta_url={codespolicy.cta_url}
          image={codespolicy.image}
          card_title={codespolicy.card_title}
          card_desc={codespolicy.card_desc}
          card_cta_text={codespolicy.card_cta_text}
          card_cta_file={codespolicy.card_cta_file}
        />
      </section>

      <section
        id="drhp"
        className={`jar-spacing-80 ${styles["jar-mob-innerspace"]}`}>
        <DRHP
          image={draftcard.image}
          heading={draftcard.heading}
          subheading={draftcard.subheading}
          cta_text={draftcard.cta_text}
          cta_url={draftcard.cta_url}
          cta_text_one={draftcard.cta_text_one}
          cta_url_one={draftcard.cta_url_one}
        />
      </section>
    </MetaSeo>
  );
};

export async function getServerSideProps(ctx: GetServerSidePropsContext) {
  try {
    const showData = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_API_URL}investor-connect`,
      {
        method: "POST",
      }
    );
    const investorData = await showData.json();
    const host = ctx.req.headers.host;
    const protocol = "https";
    const fullUrl = `${protocol}://${host}${ctx.resolvedUrl}`;
    return {
      props: {investorData, fullUrl, fallback: false},
    };
  } catch (error) {
    return {props: {error: error}};
  }
}

// import {GetStaticProps} from "next";

// export const getStaticProps: GetStaticProps = async () => {
//   try {
//     const showData = await fetch(
//       `${process.env.NEXT_PUBLIC_BASE_API_URL}investor-connect`,
//       {
//         method: "POST",
//       }
//     );

//     const investorData = await showData.json();

//     return {
//       props: {
//         investorData,
//         // you cannot use req/res, so remove host/protocol here
//         fallback: false,
//       },
//       // revalidate means ISR (regenerates every N seconds)
//       revalidate: 300,
//     };
//   } catch (error) {
//     return {
//       props: {error: String(error)},
//     };
//   }
// };

export default InvestorConnect;
