import React, {useEffect, useState} from "react";
import {
  Col,
  Container,
  Nav,
  Navbar,
  NavDropdown,
  Row,
  Tab,
  Tabs,
} from "react-bootstrap";
import Image from "next/image";
import hambergLogo from "../../../public/svgs/hamberger-three-line.svg";
import hambergLogoClose from "../../../public/images/hamberger-cross-menu.svg";
import Link from "next/link";
import {usePathname} from "next/navigation";
import JaroHeader from "../JaroHeader";
import pgArrow from "../../../public/svgs/pg_arrow.svg";
import dd_arw from "../../../public/svgs/dd-icon.svg";
import useIsDesktop from "@/hooks/useIsDesktop";
import {useRouter} from "next/router";
// import navLogo from "../../../public/svgs/Logo (4).svg";
// import universityLogo from "../../../public/svgs/bg_logo.svg";
import CoursesLogo from "../../../public/svgs/jaro-course-icon.svg";

interface headerMenu {
  parentTitle: string;
  parenturl: string;
  childMenu: childMenu[];
}
interface childList {
  subchildmenutitle: string;
  subchildmenutitleurl: string;
}
interface childMenu {
  subChildMenu: childList[];
  childmenutitle: string;
  childmenutitleurl: string;
  courses: childsSub[];
}
interface childsSub {
  courseheading: string;
  coursecards: courses[];
}
interface courses {
  post_title: string;
  slug: string;
  admission_close_cat: string;
  duration_years: string;
  menu_icon: string;
  content: string;
}

//jaro-connect-header
interface JaroConnectHeaderData {
  jaroconnect_header_log: string;
  jaroconnect_header_cta_text: string;
  jaroconnect_header_cta_url: string;
}

//jaro-connect-header
interface HeaderProps {
  data: {
    header_logo: string;
    headermenu: headerMenu[];
    jaroconnect_header: JaroConnectHeaderData;
    loginregister: loginregister[];
  };
}
interface loginregister {
  slug: string;
  loginctaurl: string;
  registerctaurl: string;
}
const Header = ({headerDataa}: any) => {
  const [headerData, setheaderData] = useState<HeaderProps>();
  // console.log(headerDataa,"headerDataaheaderDataaheaderDataaheaderDataa")

  //jaro-connect-header
  const pathname = usePathname();
  const isJarConnectPage = pathname === "/jaroconnect";
  //jaro-connect-header
  // console.log(pathname, "pathnamepathnamepathname");

  const [isScrolled, setIsScrolled] = useState(false);
  const [aiHovered, setAiHovered] = useState(false);

  // navbar cloese when redirect other page for mobile
  const [isNavExpanded, setIsNavExpanded] = useState(false);
  const handleToggle = (
    expanded: boolean | ((prevState: boolean) => boolean)
  ) => {
    setIsNavExpanded(expanded);
  };
  const closeMenu = () => {
    setIsNavExpanded(false);
    setAiHovered(false);
  };
  const handleAiClick = () => {
    // e.preventDefault();
    setAiHovered(!aiHovered);
  };
  const [isddtextMobile, setisddtextMobile] = useState(false);

  const openmobiledd = () => {
    setisddtextMobile((prev) => !prev);
  };
  const [sidetabName, setsidetabName] = useState("Course");

  const handlesidetabName = (e: string | null) => {
    if (!e) return;
    setsidetabName(e);
  };
  const isDesktop = useIsDesktop();
  //jaro-connect-header
  const jaroHeaderData = headerData?.data.jaroconnect_header;
  //jaro-connect-header

  const router = useRouter();
  const [loginUrl, setLoginUrl] = useState("");
  const [registerUrl, setRegisterUrl] = useState("");

  // console.log(loginUrl, registerUrl, "login register");

  useEffect(() => {
    const fetchheaderdata = async () => {
      try {
        const showData = await fetch("/api/header-nav", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
        });
        const headerData = await showData.json();
        setheaderData(headerData);

        // Only run this when router is ready
        if (router.isReady && headerData?.data?.loginregister) {
          const slug = router.asPath.replace(/^\/|\/$/g, "");
          const segments = slug.split("/");
          const pathname = segments[segments.length - 1];

          const matches = headerData.data.loginregister || [];
          const matched = matches.find(
            (item: {slug: string}) => item.slug === pathname
          );

          if (matched) {
            setLoginUrl(matched.loginctaurl);
            setRegisterUrl(matched.registerctaurl);
          } else {
            // setLoginUrl("");
            // setRegisterUrl("/login");
          }
        }
      } catch (error) {
        console.error("Header data fetch error:", error);
      }
    };

    if (router.isReady) {
      fetchheaderdata();
    }
  }, [router.isReady]);

  // 1. Fetch header data
  useEffect(() => {
    setheaderData(headerDataa);
    // const fetchHeaderData = async () => {
    //   try {
    //     const showData = await fetch(
    //       `${process.env.NEXT_PUBLIC_BASE_API_URL}header-nav`,
    //       {
    //         method: "POST",
    //       }
    //     );
    //     const headerData = await showData.json();
    //     setheaderData(headerData);
    //   } catch (error) {
    //     console.error("Header data fetch failed:", error);
    //   }
    // };

    // fetchHeaderData();
  }, []);

  // 2. Handle route changes and update login/register URLs
  useEffect(() => {
    const handleRouteChange = (url: string) => {
      if (!headerData?.data?.loginregister) return;

      const slug = url.replace(/^\/|\/$/g, "");
      const segments = slug.split("/");
      const pathname = segments[segments.length - 1];

      const matches = headerData.data.loginregister || [];
      const matched = matches.find((item) => item.slug === pathname);

      if (matched) {
        setLoginUrl(matched.loginctaurl);
        setRegisterUrl(matched.registerctaurl);
      } else {
        setLoginUrl("");
        setRegisterUrl("");
      }
    };

    // Run once on initial load
    if (router.isReady) {
      handleRouteChange(router.asPath);
    }

    // Listen to route change complete events
    router.events.on("routeChangeComplete", handleRouteChange);

    // Cleanup
    return () => {
      router.events.off("routeChangeComplete", handleRouteChange);
    };
  }, [headerData, router.isReady]);

  //clsoing the courses tab megamenu script
  const closeDropdown = () => {
    // Close mega dropdown (desktop)
    const toggle = document.querySelector(
      ".dd-course .dropdown-toggle"
    ) as HTMLElement;
    toggle?.click();

    if (window.innerWidth <= 991) {
      const navbarCollapse = document.querySelector(
        ".navbar-collapse.show"
      ) as HTMLElement;
      const toggler = document.querySelector(".navbar-toggler") as HTMLElement;

      if (navbarCollapse) {
        navbarCollapse.classList.remove("show"); // collapse the menu
      }

      if (toggler && !toggler.classList.contains("collapsed")) {
        toggler.classList.add("collapsed"); // important for CSS icon swap
      }

      const backdrop = document.querySelector(".offcanvas-backdrop");
      if (backdrop) backdrop.remove();
    }
  };
  //clsoing the courses tab megamenu script

  return (
    <header className={`header`}>
      <Navbar
        expand="lg"
        className={`py-3 py-lg-4 ${isScrolled ? "active_nav" : ""}`}
        onToggle={handleToggle}
        expanded={isNavExpanded}>
        {/* //jaro-connect-header */}
        {isJarConnectPage && jaroHeaderData ? (
          <JaroHeader
            jaroconnect_header_log={jaroHeaderData.jaroconnect_header_log}
            jaroconnect_header_cta_text={
              jaroHeaderData.jaroconnect_header_cta_text
            }
            jaroconnect_header_cta_url={
              jaroHeaderData.jaroconnect_header_cta_url
            }
          />
        ) : (
          <Container>
            {headerData && (
              <>
                <Link href="/" className="me-3">
                  <Image
                    src={headerData.data.header_logo}
                    height={22}
                    width={160}
                    alt={"Jaro Education"}
                    className="header-logo"
                  />
                </Link>
                <Navbar.Toggle
                  aria-controls="navbarScroll"
                  className="menu_btn"
                  // onClick={updateHamburgerIcon}
                >
                  <Image
                    src={hambergLogo}
                    alt="Jaro Education"
                    height={16}
                    width={16}
                    className="HambergerMenu"
                  />
                  <Image
                    src={hambergLogoClose}
                    alt="Jaro Education"
                    height={16}
                    width={16}
                    className="HambergerMenuClose"
                  />
                </Navbar.Toggle>
                <Navbar.Collapse id="navbarScroll" className="override-canvas">
                  <Nav
                    className="d-flex align-items-center justify-lg-content-between w-100 header-responsive"
                    navbarScroll>
                    <NavDropdown
                      title={isDesktop ? "Course" : sidetabName}
                      id="dd-course"
                      className="dd-course d-flex header-links"
                      data-bs-scroll="false"
                      data-bs-auto-close="outside">
                      <Tab.Container
                        id="left-tabs-example"
                        defaultActiveKey={
                          headerData.data.headermenu[0].childMenu[0]
                            .childmenutitle
                        }>
                        <Row className="px-3 g-0 ">
                          <Col lg={3}>
                            <div
                              className={`side-nav-bar  webkitscroller ${
                                isddtextMobile ? "overflow-scroll" : ""
                              }`}>
                              <h4
                                className={`fw-bold raleway-ff fs-24 d-block d-lg-none d-flex align-items-center justify-content-between py-3 border-bottom mb-3 bg-white mobile-text-dd `}
                                onClick={openmobiledd}>
                                Browse by Domains{" "}
                                <Image
                                  src={dd_arw}
                                  alt={"Jaro Education"}
                                  width={22}
                                  height={22}
                                />
                              </h4>
                              <h4 className="fw-bold raleway-ff fs-24 d-lg-block d-none">
                                Browse by Domains
                              </h4>
                              <Nav
                                variant="pills"
                                className="flex-column"
                                onSelect={handlesidetabName}
                                defaultActiveKey={
                                  headerData.data.headermenu[0].childMenu[0]
                                    .childmenutitle
                                }>
                                {headerData.data.headermenu[0].childMenu.map(
                                  (itm, idx) => (
                                    <Nav.Item key={idx}>
                                      <Nav.Link eventKey={itm.childmenutitle}>
                                        {itm.childmenutitle}
                                      </Nav.Link>
                                    </Nav.Item>
                                  )
                                )}
                              </Nav>
                              <div
                                className="text-center p-md-5 p-4 "
                                onClick={closeMenu}>
                                <Link
                                  href={"/all-courses-universities"}
                                  className="btnBlueOrg"
                                  onClick={closeDropdown}>
                                  <span className="labelUp">Explore All</span>
                                  <span className="labelUp">Explore All</span>
                                </Link>
                              </div>
                            </div>
                          </Col>
                          <Col lg={9}>
                            <div className="main-nav-tab px-lg-4 overflow-custom pb-lg-5 webkitscroller mobile-overflow-hidden">
                              <Tab.Content>
                                {headerData.data.headermenu[0].childMenu.map(
                                  (itms, dx) => (
                                    <Tab.Pane
                                      eventKey={itms.childmenutitle}
                                      key={dx}>
                                      <p
                                        className="fs-24 mb-4 title"
                                        dangerouslySetInnerHTML={{
                                          __html: `${itms.childmenutitle} <span>(${itms.courses.length}+)</span>`,
                                        }}></p>
                                      <Tabs
                                        id="justify-tab-example"
                                        className="mb-3"
                                        justify>
                                        {itms.courses.map((itm, idx) => (
                                          <Tab
                                            eventKey={itm.courseheading}
                                            title={itm.courseheading}
                                            key={idx}>
                                            <Row className="mb-5 mb-lg-0">
                                              {itm.coursecards.map(
                                                (itms, idnx) => (
                                                  <Col
                                                    md={4}
                                                    key={idnx}
                                                    className="margin-top-60">
                                                    <div
                                                      className="pg_card position-relative"
                                                      onClick={closeDropdown}>
                                                      <Link
                                                        href={`/${itms.slug}`}>
                                                        <div className="pg_logo">
                                                          <Image
                                                            alt="Jaro Education"
                                                            src={
                                                              itms.menu_icon ||
                                                              CoursesLogo
                                                            }
                                                            width={88}
                                                            height={88}
                                                            className="img-fluid object-fit-fill img-edit"
                                                          />
                                                        </div>
                                                        <p className="moretext d-flex gap-2 justify-content-end mb-2 ">
                                                          {
                                                            itms.admission_close_cat
                                                          }
                                                          <Image
                                                            src={pgArrow}
                                                            alt="Jaro Education"
                                                            width={16}
                                                            height={16}
                                                          />
                                                        </p>
                                                        <h5
                                                          className="title"
                                                          dangerouslySetInnerHTML={{
                                                            __html: `${itms.post_title}`,
                                                          }}></h5>
                                                        <span
                                                          className="u-city"
                                                          dangerouslySetInnerHTML={{
                                                            __html: `${itms.content}`,
                                                          }}></span>
                                                      </Link>
                                                    </div>
                                                  </Col>
                                                )
                                              )}
                                            </Row>
                                          </Tab>
                                        ))}
                                      </Tabs>
                                    </Tab.Pane>
                                  )
                                )}
                              </Tab.Content>
                            </div>
                          </Col>
                        </Row>
                      </Tab.Container>
                    </NavDropdown>
                    <div className="d-lg-flex d-block align-items-center gap-4 w-lg-auto w-100 justify-content-end">
                      <ul className="list-unstyled d-lg-flex d-block gap-4 align-items-center header_links">
                        {headerData.data.headermenu
                          .slice(1, headerData.data.headermenu.length - 1)
                          .map((hl, dx) => (
                            <li key={dx}>
                              {hl.parentTitle === "More" ? (
                                <>
                                  <NavDropdown
                                    title="More"
                                    id="dd-more"
                                    className="dd-more list-unstyled"
                                    align="end"
                                    as="ol">
                                    {hl.childMenu.map((cl, dx) => (
                                      <>
                                        {cl.childmenutitle === "AI Tools" ? (
                                          <div className="dropdown-item">
                                            <div
                                              // onMouseEnter={() => setAiHovered(true)}
                                              // onMouseLeave={() => setAiHovered(false)}
                                              onClick={handleAiClick}
                                              className="header-links ai-tools">
                                              {cl.childmenutitle}
                                              <Image
                                                src={dd_arw}
                                                alt={"Jaro Education"}
                                                width={18}
                                                height={18}
                                                className={"ai_arw"}
                                              />
                                              <ul
                                                title="AI Tools"
                                                className={`list-unstyled ai-lists ${
                                                  aiHovered
                                                    ? "d-block"
                                                    : "d-none"
                                                }`}>
                                                {cl.subChildMenu.map(
                                                  (subcl, dx) => (
                                                    <NavDropdown.Item
                                                      as="li"
                                                      key={dx}
                                                      onClick={closeMenu}>
                                                      <Link
                                                        // target="_bank" // this is for ai tools
                                                        href={`${subcl.subchildmenutitleurl}`}>
                                                        {
                                                          subcl.subchildmenutitle
                                                        }
                                                      </Link>
                                                    </NavDropdown.Item>
                                                  )
                                                )}
                                              </ul>
                                            </div>
                                          </div>
                                        ) : (
                                          <>
                                            {
                                              <NavDropdown.Item
                                                as="li"
                                                key={dx}>
                                                <Link
                                                  href={`/${cl.childmenutitleurl}`}
                                                  className="header-links"
                                                  onClick={closeMenu}>
                                                  {cl.childmenutitle}
                                                </Link>
                                              </NavDropdown.Item>
                                            }
                                          </>
                                        )}
                                      </>
                                    ))}
                                  </NavDropdown>
                                </>
                              ) : (
                                <Link
                                  className="header-links"
                                  href={hl.parenturl}
                                  onClick={closeMenu}>
                                  {hl.parentTitle}
                                </Link>
                              )}
                            </li>
                          ))}
                      </ul>
                      {loginUrl && registerUrl ? (
                        //* Course-Page btns *//
                        <>
                          <div
                            className="btnBlueOrg d-block "
                            onClick={closeMenu}>
                            <Link
                              href={`${
                                loginUrl
                                  ? loginUrl
                                  : "https://enrollment.jaroeducation.com/"
                              }`}>
                              <span className="labelUp">Login</span>
                              <span className="labelUp">Login</span>
                            </Link>
                          </div>
                          <div
                            className="btnBlueOrg d-block mt-lg-0 mt-3"
                            onClick={closeMenu}>
                            <Link
                              href={`${
                                registerUrl
                                  ? registerUrl
                                  : "https://enrollment.jaroeducation.com/"
                              }`}>
                              <span className="labelUp">Enroll Now</span>
                              <span className="labelUp">Enroll Now</span>
                            </Link>
                          </div>
                        </>
                      ) : (
                        //* Home_page btns *//
                        <>
                          <div
                            className="btnBlueOrg d-block "
                            onClick={closeMenu}>
                            <Link href={`https://enrollment.jaroeducation.com/`}>
                              <span className="labelUp">Login</span>
                              <span className="labelUp">Login</span>
                            </Link>
                          </div>
                          {/* <div className="btnBlueOrg d-block mt-lg-0 mt-3" onClick={closeMenu}>
                            <Link href="https://enrollment.jaroeducation.com/online/student_register">
                              <span className="labelUp">Register</span>
                              <span className="labelUp">Register</span>
                            </Link>
                          </div> */}
                        </>
                      )}
                    </div>
                  </Nav>
                </Navbar.Collapse>
              </>
            )}
          </Container>
        )}
      </Navbar>
    </header>
  );
};

export default Header;
