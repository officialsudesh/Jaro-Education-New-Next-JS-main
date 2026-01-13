import React, {useEffect, useState} from "react";
import {Container, Row, Col} from "react-bootstrap";
import Link from "next/link";
import { useRouter } from "next/router";
import Image from "next/image";
import Phone from "../../../public/svgs/phone-icon.svg";
import Mail from "../../../public/svgs/mail-icon.svg";
// import FooterLogo from "../../../public/svgs/footer-logo.svg";
import Facebook from "../../../public/svgs/facebook.svg";
import Linkedin from "../../../public/svgs/linkedin.svg";
import Twitter from "../../../public/svgs/twitter.svg";
import Instagram from "../../../public/svgs/instagram.svg";
import youtube from "../../../public/images/youtube-logo.png";
import FooterPhone from "../../../public/images/footer-phone.svg";
import whatsAppIconImg from "../../../public/svgs/whsapplogo.svg";

interface fchildMenuArr {
  title: string;
  url: string;
}
interface fmenuArr {
  childMenu: fchildMenuArr[];
  parentTitle: string;
  parenturl: string;
}
interface fDataProps {
  data: {
    footermenu: fmenuArr[];
    social_media: {
      footer_clear_doubts_ph: string;
      jaro_phone: string;
      jaro_email: string;
      footer_logo: string;
      facebook: string;
      linkedin: string;
      twitter: string;
      instagram: string;
      youtube: string;
      footer_about: string;
      footer_logo_description: string;
      talk_to_expert: string;
    };
  };
}

const Footer = () => {
  const [footerData, setFooterData] = useState<fDataProps>();

  useEffect(() => {
    const fetchFooterData = async () => {
      try {
        const response = await fetch(
          `/api/footer-nav`,
          // `${process.env.NEXT_PUBLIC_BASE_API_URL}footer-nav`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
          }
        );

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        setFooterData(data);
      } catch (error) {
        console.error("Error fetching footer data:", error);
      }
    };

    fetchFooterData();
  }, []);

  const router = useRouter();
  const path = router.asPath.split("?")[0];

  const currYear = new Date();
  // console.log(footerData, "footerData");
  return (
    <>
      {footerData && (
        <><div className="footer_blue">
          <Container>
            <Row className="align-items-center">
              <Col lg={7} md={12} className="mb-lg-0 mb-4">
                <p className="fs_18 fw-semibold text-white ffp-fw-600">
                  {footerData.data.social_media.talk_to_expert}
                </p>
              </Col>
                <Col lg={2} md={12} className="mb-lg-0 mb-3">
                {/* <Link href={`tel:${footerData.data.social_media.jaro_phone}`}>
                  <Image className="me-2 pe-1" src={Phone} alt={"..."} />
                  {footerData.data.social_media.jaro_phone}
                </Link> */}
                <Link href={`tel:${
                  path === "/corporate-partnership"
                    ? "+91 7718040143"
                    : footerData.data.social_media.jaro_phone
                }`}>
                  <Image className="me-2 pe-1" src={Phone} alt={"..."} />
                  {path === "/corporate-partnership"
                    ? "+91 7718040143"
                    : footerData.data.social_media.jaro_phone}
                </Link>
              </Col>
              <Col lg={3} md={12}>
                {/* <Link
                  href={`mailto:${footerData.data.social_media.jaro_email}`}>
                  <Image className="me-2 pe-1" src={Mail} alt={"..."} />
                  {footerData.data.social_media.jaro_email}
                </Link> */}
                <Link href={`mailto:${
                  path === "/corporate-partnership"
                    ? "corporaterelations@jaro.in"
                    : footerData.data.social_media.jaro_email
                }`}>
                  <Image className="me-2 pe-1" src={Mail} alt={"..."} />
                  {path === "/corporate-partnership"
                    ? "corporaterelations@jaro.in"
                    : footerData.data.social_media.jaro_email}
                </Link>
              </Col>
            </Row>
          </Container>
        </div><footer className="position-relative">

            <div className="sub_footer">
              <Container className="mini_container">
                <Row className="align-items-center">
                  <Col lg={9} md={12}>
                    <Link href="/">
                      <Image
                        src={`${footerData.data.social_media.footer_logo}`}
                        alt={"..."}
                        width={300}
                        height={28}
                        className="img-fluid" />
                    </Link>
                    <p className="clear_doubt fs-18 mt-2 pt-1 text-white ffp-fw-600">
                      Call us to clear your doubts at :
                      <Link
                        href={`tel:${footerData.data.social_media.talk_to_expert}`}
                        className="text-white">
                        {footerData.data.social_media.footer_clear_doubts_ph}
                      </Link>
                    </p>
                  </Col>
                  <Col lg={3} md={12} className="mt-lg-0 mt-4">
                    <div className="d-flex justify-content-lg-center justify-content-md-start social-media-logos">
                      <Link
                        href={`${footerData.data.social_media.facebook}`}
                        className="me-3">
                        <Image
                          src={Facebook}
                          alt={`${footerData.data.social_media.facebook}`} />
                      </Link>
                      <Link
                        href={`${footerData.data.social_media.linkedin}`}
                        className="me-3">
                        <Image
                          src={Linkedin}
                          alt={`${footerData.data.social_media.linkedin}`} />
                      </Link>
                      <Link
                        href={`${footerData.data.social_media.twitter}`}
                        className="me-3">
                        <Image
                          src={Twitter}
                          alt={`${footerData.data.social_media.twitter}`} />
                      </Link>
                      <Link
                        href={`${footerData.data.social_media.instagram}`}
                        className="me-3">
                        <Image
                          src={Instagram}
                          alt={`${footerData.data.social_media.instagram}`} />
                      </Link>
                      <Link
                        href={`${footerData.data.social_media.youtube}`}
                        className="me-3">
                        <Image
                          src={youtube}
                          alt={`${footerData.data.social_media.youtube}`} />
                      </Link>
                    </div>
                  </Col>
                </Row>
                <div className="horizontal_line"></div>
                <Row>
                  {footerData.data.footermenu.map((items, index) => {
                    if (index === 4) return null;
                    return (
                      <Col lg={4} md={6} className="horizontal_line" key={index}>
                        <h6 className="fs-18 mb-2 pb-1 text-white ffp-fw-500 text-uppercase">
                          {items.parentTitle}
                        </h6>
                        <ul>
                          {items.childMenu.map((itm, ix) => (
                            <li key={ix}>
                              <Link href={`${itm.url}`}>{itm.title}</Link>
                            </li>
                          ))}
                        </ul>

                        {index === 3 && footerData.data.footermenu[index + 1] && (
                          <>
                            <h6 className="fs-18 mb-2 pb-1 text-white ffp-fw-500 text-uppercase mt-4">
                              {footerData.data.footermenu[index + 1].parentTitle}
                            </h6>
                            <ul>
                              {footerData.data.footermenu[index + 1].childMenu.map((itm, ix) => (
                                <li key={ix}>
                                  <Link href={`${itm.url}`}>{itm.title}</Link>
                                </li>
                              ))}
                            </ul>
                          </>
                        )}
                      </Col>
                    );
                  })}
                </Row>

                {/* <Row>
      <Col lg={4} md={6} className="mb-lg-0 mb-3">
        <h6 className="fs-18 mb-2 pb-1 text-white ffp-fw-500 text-uppercase">
          Online Bachelors Degree Programs
        </h6>
        <ul>
          <li>
            <Link href="...">
              Online BCA - Manipal University, Jaipur
            </Link>
          </li>
          <li>
            <Link href="...">
              Online BBA- Manipal University, Jaipur
            </Link>
          </li>
          <li>
            <Link href="...">
              Online BBA Degree Program-Dr D. Y. Patil Vidyapeeth Pune
            </Link>
          </li>
          <li>
            <Link href="...">
              Online B.Com- Manipal University, Jaipur
            </Link>
          </li>
        </ul>
      </Col>
      <Col lg={4} md={6} className="mb-lg-0 mb-3">
        <h6 className="fs-18 mb-2 pb-1 text-white ffp-fw-500 text-uppercase">
          Online Masters Degree and PG Programs
        </h6>
        <ul>
          <li>
            <Link href="...">
              Online MBA – Dr. D. Y. Patil Vidyapeeth
            </Link>
          </li>
          <li>
            <Link href="...">
              Online MBA – Manipal University, Jaipur
            </Link>
          </li>
          <li>
            <Link href="...">
              Online MBA Degree Programme Symbiosis School for{" "}
            </Link>
          </li>
          <li>
            <Link href="...">
              Online and Digital Learning (SSODL)
            </Link>
          </li>
          <li>
            <Link href="...">
              Online Master of Business Administration Chandigarh
              University{" "}
            </Link>
          </li>
          <li>
            <Link href="...">
              Executive MBA Dayananda Sagar University
            </Link>
          </li>
          <li>
            <Link href="...">
              Master of Science (Data Science) Symbiosis School for
              Online and Digital Learning (SSODL){" "}
            </Link>
          </li>
          <li>
            <Link href="...">
              Online Master of Science (Economics) Symbiosis School
              for Online and Digital Learning (SSODL)
            </Link>
          </li>
          <li>
            <Link href="...">
              Online M.Sc. (Computer Applications) Symbiosis School
              for Online and Digital Learning (SSODL)
            </Link>
          </li>
          <li>
            <Link href="...">
              Online Master of Arts (Mass Communication) Symbiosis
              School for Online and Digital Learning (SSODL){" "}
            </Link>
          </li>
          <li>
            <Link href="...">
              Online Master of Science (Data Science) Symbiosis School
              for Online and Digital Learning (SSODL)
            </Link>
          </li>
          <li>
            <Link href="...">Hybrid PGDM – WeSchool</Link>
          </li>
          <li>
            <Link href="...">
              Online MCA Programme – Manipal University Jaipur
            </Link>
          </li>
          <li>
            <Link href="...">
              Online PGDM Program – Loyola Institute of Business
              Administration (LIBA)
            </Link>
          </li>
        </ul>
      </Col>
      <Col lg={4} md={6}>
        <h6 className="fs-18 mb-2 pb-1 text-white ffp-fw-500 text-uppercase">
          Short Duration Certification Programs
        </h6>
        <ul>
          <li>
            <Link href="...">
              Post Graduate Certificate Programme in Executive General
              Management (EGMP) - IIM Tiruchirappalli
            </Link>
          </li>
          <li>
            <Link href="...">
              Certificate Programme in Digital VLSI Design Programme
              by CEP, IIT Delhi
            </Link>
          </li>
          <li>
            <Link href="...">
              Executive Programme in Operations Management and
              Analytics – IIT Delhi
            </Link>
          </li>
          <li>
            <Link href="...">
              Post Graduate Certificate Programme in Applied Data
              Science & AI - IIT Roorkee
            </Link>
          </li>
          <li>
            <Link href="...">
              Professional Certificate Programme in Digital Marketing
              for Performance & Growth - IIM Kozhikode
            </Link>
          </li>
          <li>
            <Link href="...">
              Executive Certificate Programme in Advanced Project
              Management and Analytics - IIM MUMBAI
            </Link>
          </li>
          <li>
            <Link href="...">
              Executive Programme in Business Finance - IIM Ahmedabad
            </Link>
          </li>
          <li>
            <Link href="...">
              New Age Management Programme for Senior Professionals
              IIM Kozhikode
            </Link>
          </li>
        </ul>
      </Col>
    </Row>
    <hr className="horizontal_line" />
    <Row>
      <Col lg={4} md={6} className="mb-lg-0 mb-3">
        <h6 className="fs-18 mb-2 pb-1 text-white ffp-fw-500 text-uppercase">
          Trending Programs
        </h6>
        <ul>
          <li>
            <Link href="...">Doctorate & Phd Courses </Link>
          </li>
          <li>
            <Link href="...">Online MBA Courses</Link>
          </li>
          <li>
            <Link href="...">Online PG Programs</Link>
          </li>
          <li>
            <Link href="...">Online UG Programs</Link>
          </li>
          <li>
            <Link href="...">Finance Programs</Link>
          </li>
          <li>
            <Link href="...">International Programs</Link>
          </li>
          <li>
            <Link href="...">Analytics & Data Science Programs</Link>
          </li>
          <li>
            <Link href="...">Management & Leadership Programs</Link>
          </li>
        </ul>
        <h6 className="fs-18 mb-2 pb-1 text-white ffp-fw-500 text-uppercase">
          Fulltime Masters and PG Programs
        </h6>
        <ul className="mt-lg-5 pt-lg-1 mt-3">
          <li>
            <Link href="...">
              MBA Program in Real Estate - Niranjan Hiranandani School
              of Real Estate - HSNC University
            </Link>
          </li>
        </ul>
      </Col>
      <Col lg={4} md={6} className="mb-lg-0 mb-3">
        <h6 className="fs-18 mb-2 pb-1 text-white ffp-fw-500 text-uppercase">
          Trending PG & UG Programs
        </h6>
        <ul>
          <li>
            <Link href="...">Online MBA</Link>
          </li>
          <li>
            <Link href="...">Online Mcom</Link>
          </li>
          <li>
            <Link href="...">Online MCA </Link>
          </li>
          <li>
            <Link href="...">Online BCA </Link>
          </li>
          <li>
            <Link href="...">Online BBA</Link>
          </li>
          <li>
            <Link href="...">Online Bcom</Link>
          </li>
        </ul>
      </Col>
      <Col lg={4} md={6}>
        <h6 className="fs-18 mb-2 pb-1 text-white ffp-fw-500 text-uppercase">
          Long Duration Certification Programs
        </h6>
        <ul>
          <li>
            <Link href="...">
              Professional Certificate Programme in Strategic
              Management IIM Kozhikode
            </Link>
          </li>
          <li>
            <Link href="...">
              Post Graduate Certificate Programme in Digital Strategy
              and Marketing Analytics - IIM Nagpur
            </Link>
          </li>
          <li>
            <Link href="...">
              Professional Certificate Programme in Data Science for
              Business Decisions – IIM Kozhikode
            </Link>
          </li>
          <li>
            <Link href="...">
              Post Graduate Certificate Programme in Banking and
              Finance - IIM Trichy
            </Link>
          </li>
          <li>
            <Link href="...">
              Post Graduate Certificate Programme in General
              Management - IIM Nagpur
            </Link>
          </li>
          <li>
            <Link href="...">
              Post Graduate Certificate Programme in Supply Chain
              Operations & Analytics (SCOA) - IIM Nagpur
            </Link>
          </li>
          <li>
            <Link href="...">
              Accelerated General Management Programme - IIM Ahmedabad
            </Link>
          </li>
          <li>
            <Link href="...">
              Executive Post Graduate Certificate Program in General
              Management - IIM Visakhapatnam
            </Link>
          </li>
          <li>
            <Link href="...">
              Post Graduate Certificate Programme in Financial
              Technologies (FinTech) - IIM Nagpur
            </Link>
          </li>
          <li>
            <Link href="...">
              Post Graduate Certificate Programme in Executive General
              Management (EGMP) - IIM Tiruchirappalli
            </Link>
          </li>
          <li>
            <Link href="...">
              PG Certificate Programme in Cyber Security Management
              and Data Science Programme by - IIM Nagpur
            </Link>
          </li>
          <li>
            <Link href="...">
              Post Graduate Certificate Programme in Executive General
              Management (EGMP) - IIM Tiruchirappalli
            </Link>
          </li>
        </ul>
      </Col>
    </Row>
    <hr className="horizontal_line" />
    <Row>
      <Col lg={4} md={6} className="mb-lg-0 mb-3">
        <h6 className="fs-18 mb-2 pb-1 text-white ffp-fw-500 text-uppercase">
          AI Powered Tool
        </h6>
        <ul>
          <li>
            <Link href="...">ROI Calculator</Link>
          </li>
          <li>
            <Link href="...">Skill Gap Calculator</Link>
          </li>
        </ul>
      </Col>
      <Col lg={4} md={6} className="mb-lg-0 mb-3">
        <h6 className="fs-18 mb-2 pb-1 text-white ffp-fw-500">
          Discover More
        </h6>
        <ul>
          <li>
            <Link href="...">About US</Link>
          </li>
          <li>
            <Link href="...">Our Partners</Link>
          </li>
          <li>
            <Link href="...">Career at Jaro</Link>
          </li>
          <li>
            <Link href="...">Student Help Desk</Link>
          </li>
        </ul>
      </Col>
      <Col lg={4} md={6}>
        <h6 className="fs-18 mb-2 pb-1 text-white ffp-fw-500">
          Sitemap
        </h6>
        <ul>
          <li>
            <Link href="...">About Jaro Education</Link>
          </li>
          <li>
            <Link href="...">Payment</Link>
          </li>
          <li>
            <Link href="...">Contact Us</Link>
          </li>
          <li>
            <Link href="...">Student Grievance Redressal</Link>
          </li>
          <li>
            <Link href="...">Terms of Use</Link>
          </li>
        </ul>
      </Col>
    </Row>
    <hr className="horizontal_line" />
    <Row>
      <Col lg={4} md={6} className="mb-lg-0 mb-3">
        <h6 className="fs-18 mb-2 pb-1 text-white ffp-fw-500">
          Sitemap
        </h6>
        <ul>
          <li>
            <Link href="...">Mumbai</Link>
          </li>
          <li>
            <Link href="...">Pune</Link>
          </li>
          <li>
            <Link href="...">Chennai</Link>
          </li>
          <li>
            <Link href="...">Hyderabad</Link>
          </li>
          <li>
            <Link href="...">Bangalore</Link>
          </li>
          <li>
            <Link href="...">Gurugram</Link>
          </li>
          <li>
            <Link href="...">Noida</Link>
          </li>
          <li>
            <Link href="...">New Delhi</Link>
          </li>
          <li>
            <Link href="...">Ahmedabad</Link>
          </li>
          <li>
            <Link href="...">Nagpur</Link>
          </li>
          <li>
            <Link href="...">Jaipur</Link>
          </li>
          <li>
            <Link href="...">Kolkata</Link>
          </li>
          <li>
            <Link href="...">Chandigarh</Link>
          </li>
          <li>
            <Link href="...">Lucknow</Link>
          </li>
          <li>
            <Link href="...">Kochi</Link>
          </li>
        </ul>
      </Col>
      <Col lg={4} md={6} className="mb-lg-0 mb-3">
        <h6 className="fs-18 mb-2 pb-1 text-white ffp-fw-500 text-uppercase">
          In-Demand MBA Courses
        </h6>
        <ul>
          <li>
            <Link href="...">MBA in Finance</Link>
          </li>
          <li>

            <Link href="...">MBA in Marketing</Link>
          </li>
          <li>
            <Link href="...">MBA in Human Resource Management</Link>
          </li>
          <li>
            <Link href="...">MBA in Systems & Operations</Link>
          </li>
          <li>
            <Link href="...">MBA Project Management</Link>
          </li>
          <li>
            <Link href="...">MBA in Business Analytics</Link>
          </li>
        </ul>
      </Col>
      <Col lg={4} md={6}>
        <h6 className="fs-18 mb-2 pb-1 text-white ffp-fw-500 text-uppercase">
          Resources
        </h6>
        <ul>
          <li>
            <Link href="...">Blogs</Link>
          </li>
          <li>
            <Link href="...">Reviews</Link>
          </li>
          <li>
            <Link href="...">Free Courses</Link>
          </li>
          <li>
            <Link href="...">Free Bootcamps</Link>
          </li>
          <li>
            <Link href="...">Jaro Connect</Link>
          </li>
        </ul>
      </Col>
    </Row> */}
                {/* <hr className="horizontal_line" /> */}
                <p className="fs-14 text-white mt-4">
                  Copyright © {currYear.getFullYear()} Jaro Education. All rights
                  reserved.
                </p>
              </Container>
            </div>
            <div className="footerBluePhone d-md-block d-none">
              <figure>
                <Link href="tel:+91 98190 16678">
                  <Image src={FooterPhone} alt="phone" />
                </Link>
              </figure>
            </div>
          </footer></>
      )}

      <div className="whatsAppIcon">
        {" "}
        <Link
          href="https://api.whatsapp.com/send/?phone=918976850300&text&type=phone_number&app_absent=0"
          target="_blank">
          <Image
            src={whatsAppIconImg}
            alt="whatsapp Jaro Education"
            height={42}
            width={42}
          />
        </Link>
      </div>
    </>
  );
};

export default Footer;
