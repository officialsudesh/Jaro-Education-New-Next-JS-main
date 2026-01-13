// @refresh reset
import React, {useEffect, useState} from "react";
import Image from "next/image";
import {Badge, Container} from "react-bootstrap";
import styles from "./hero.module.scss";
import imgSearch from "../../../../public/svgs/searcharrow.svg";
import Link from "next/link";
import {heroSecDataprops} from "@/type/interface";
import SearchDDCompo from "./search-dd/searchcompo";
import ddArrow from "../../../../public/svgs/searchSVG.svg";
import CountUp from "react-countup";
import useAnimateSections from "@/hooks/ScrollAnimate";
import Head from "next/head";

const HeroSection: React.FC<{heroData?: heroSecDataprops}> = ({heroData}) => {
  const animations = [
    {
      selector: ".jsbanner-element",
      yOffset: 100,
      duration: 1.2,
      delay: 0.4,
    },
    {
      selector: ".banner-element",
      yOffset: 120,
      duration: 1.5,
      delay: 0.4,
    },
  ];

  useAnimateSections(animations);

  const [isOpen, setIsOpen] = useState(true);
  const [isWebdevise, setisWebdesive] = useState(true);
  const openPopup = () => setIsOpen(true);
  const closePopup = () => setIsOpen(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 769) {
        closePopup();
        setisWebdesive(false);
      } else {
        openPopup();
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  const courselist = heroData?.category_list.specialization_cat || [];
  const unversitieslist = heroData?.category_list.university_cat || [];
  // console.log(courselist, unversitieslist, "heroData");
  return (
    <section
      className={`secPad pt-3 ${styles.heroSec} ${
        isOpen ? styles.open_popup : ""
      }`}>
      <div className="rightgradient"></div>

      <Container>
        <div
          className={`${styles.heroSec__wraphold} ${
            isOpen ? styles.open_popup_position : ""
          }  `}>
          <figure className={`${styles.heroSec__img} w-100 img-fluid`}>
            <Head>
              {heroData?.bannerimage && (
                <link
                  rel="preload"
                  as="image"
                  href={heroData.bannerimage}
                  fetchPriority={"high"}
                  type="image/webp"
                />
              )}
            </Head>

            <Image
              src={heroData?.bannerimage || "/fabackimg.png"}
              alt="Great Jaro Education"
              fill
              priority
              quality={65}
              sizes="100vw"
              className={`${styles.heroSec__placeholder} object-fit-cover object-position-center`}
            />
          </figure>
          <div
            className={`${styles.heroSec__wraphold__wrap} ${
              isWebdevise ? "jsbanner-element" : ""
            }`}>
            <div className={`${isOpen ? styles.open_popup_bg : ""}`}>
              <div className={`${styles.heroSec__searchwrap}`}>
                <div className={`${styles.heroSec__ddwrap}`}>
                  <div className={`${styles.heroSec__m_dd} d-block d-lg-none`}>
                    {!isOpen && (
                      <div
                        onClick={openPopup}
                        className="d-flex gap-3 align-items-center">
                        <Image
                          src={ddArrow}
                          height={20}
                          width={20}
                          alt="..."
                          className="blackfilter m-1"
                        />
                        <div>
                          <p className="ffp-fw-400 fs-16"> Looking for</p>
                          <p className="fs-12 graylight-clr">
                            Any Course / Any University
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                  {isOpen && (
                    <div className={`${styles.m_popupdd}`}>
                      <SearchDDCompo
                        closePopup={closePopup}
                        unviersities={unversitieslist}
                        courses={courselist}
                      />
                    </div>
                  )}
                </div>
              </div>
              <div
                className={`${styles.heroSec__populars} d-flex gap-3 flex-wrap align-items-center pt-4 mt-md-3 mx-lg-5`}>
                <p className="fs-16 text-white ffp-fw-400">Popular Search : </p>
                <ul className="d-flex flex-wrap gap-md-3 gap-2">
                  {heroData?.popular_list.map((items, idx) => (
                    <li key={idx}>
                      <Link href={items.popular_search_link}>
                        <Badge
                          className={`${styles.heroSec__populars__badge} fs-16`}
                          bg="">
                          <Image
                            src={imgSearch}
                            height={18}
                            width={18}
                            alt="arrow"
                          />{" "}
                          {items.popular_search_page_name}
                        </Badge>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className={`${styles.heroSec__numbers} overflow-hidden`}>
              <ul className="row row-gap-3 justify-content-between ">
                {heroData?.counter_list.map((items, idx) => (
                  <li key={idx} className="col-md-3 col-6 text-center">
                    <h5>
                      {items.countstext}{" "}
                      {items.countprefix && (
                        <CountUp end={items.countprefix} scrollSpyOnce={true} />
                      )}{" "}
                      {items.countsufix}
                    </h5>
                    <span className={styles.subtext}>{items.subheading}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default HeroSection;
