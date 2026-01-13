/* eslint-disable @typescript-eslint/no-explicit-any */
import Image from "next/image";
import React from "react";
import styles from "./heroCard.module.scss";
// import jarologo from '../../../../public/svgs/jaroLogo.svg'
import Link from "next/link";
import {Col, Row} from "react-bootstrap";
import useAnimateSections from "@/hooks/ScrollAnimate";
import Select from "react-select";

const HeroCardComponent = ({
  CardBannerdata,
  selectedCategory,
  setSelectedCategory,
  selectedDate,
  setSelectedDate,
}: any) => {
  // console.log("CardBannerdata", CardBannerdata);

  const animations = [
    {
      selector: ".jsfind-element",
      yOffset: 100,
      duration: 1.2,
      delay: 0.4,
    },
    {
      selector: ".find-element",
      yOffset: 120,
      duration: 1.5,
      delay: 0.4,
    },
  ];

  useAnimateSections(animations);

  const dateOptions = CardBannerdata?.year_cat.map((sel: any) => ({
    label: sel?.name,
    value: sel?.slug,
  }));

  const categoriesOptions = CardBannerdata?.topics_cat.map((sel: any) => ({
    label: sel?.name,
    value: sel?.slug,
  }));

  const style = {
    control: (base: any) => ({
      ...base,
      border: `1px solid #E7E7E7`,
      boxShadow: "none",
      borderRadius: 32,
      padding: "8px 32px",
    }),
    option: (provided: any, state: {isSelected: any}) => ({
      ...provided,
      borderBottom: "1px solid rgba(0, 0, 0, 0.10)",
      fontSize: 14,
      color: "black",
      backgroundColor: state.isSelected ? "#E5F4FF" : "white",
    }),
  };

  return (
    <section className={`${styles["card_section"]}`}>
      <div className="container">
        <div className={`${styles["card_styles"]}`}>
          <div className="position-relative">
            <Image
              className={`${styles["img_styles"]} w-100 mb-md-5 mb-3`}
              src={CardBannerdata?.banner_image}
              alt={"Jaro Education"}
              width={1400}
              height={483}
            />
          </div>
          <div className={`${styles.card_below_content} jsfind-element`}>
            <div className={`${styles.tag_date}`}>
              <div className={styles.tags_p}>
                <p
                  dangerouslySetInnerHTML={{
                    __html: `${CardBannerdata?.latest_blog?.topics}`,
                  }}>
                  {/* {CardBannerdata?.latest_blog?.topics} */}
                </p>
              </div>
              <p className={styles.date}>{CardBannerdata?.latest_blog?.date}</p>
            </div>
            <h2
              className="mb-3"
              dangerouslySetInnerHTML={{
                __html: `${CardBannerdata?.latest_blog?.title}`,
              }}>
              {/* {CardBannerdata?.latest_blog?.title} */}
            </h2>
            <div
              className="mb-5"
              dangerouslySetInnerHTML={{
                __html: `${CardBannerdata?.latest_blog?.content}`,
              }}
            />
            {/* <p className="mb-5">{CardBannerdata?.latest_blog?.content}</p> */}

            <div className="d-flex justify-content-md-end">
              <Link
                className={styles.read_blog}
                href={`/blog/${CardBannerdata?.latest_blog?.slug}`}>
                Read Blog
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.blue_bg_card}>
        <Row className={`${styles.row_1144} jsfind-element`}>
          <Col md={6}>
            <p>Categories</p>
            <Select
              className={"react-select-custom"}
              classNamePrefix="react-select"
              value={selectedCategory}
              placeholder={"All"}
              onChange={setSelectedCategory}
              options={categoriesOptions}
              styles={style}
              isMulti={false}
            />
          </Col>
          <Col md={6}>
            <p>Date</p>
            <Select
              className={"react-select-custom"}
              classNamePrefix="react-select"
              placeholder={"All"}
              value={selectedDate}
              onChange={setSelectedDate}
              options={dateOptions}
              styles={style}
              isMulti={false}
              // menuIsOpen={false}
            />
          </Col>
        </Row>
      </div>
    </section>
  );
};

export default HeroCardComponent;
