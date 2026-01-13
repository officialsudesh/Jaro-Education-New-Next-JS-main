/* eslint-disable @typescript-eslint/no-explicit-any */
import Image from "next/image";
import React from "react";
import styles from "./heroCard.module.scss";
import Link from "next/link";
// import jarologo from "../../../../public/svgs/jaroLogo.svg";
import useAnimateSections from "@/hooks/ScrollAnimate";

const BlogDetailsCard = ({CardBannerdata}: any) => {
  // console.log("CardBannerdatsssssa", CardBannerdata);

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

  return (
    <section className={`${styles["card_section"]}`}>
      {/* Breadcrumb Navigation */}
      {/* <div className="container">
        <nav className="breadcrumb-nav mb-4">
          <Link href="/" className="breadcrumb-link">Home</Link>
          <span className="breadcrumb-separator"> &gt; </span>
          <Link href="/blog" className="breadcrumb-link">Blogs</Link>
          <span className="breadcrumb-separator"> &gt; </span>
          <span className="breadcrumb-current" dangerouslySetInnerHTML={{__html: CardBannerdata?.title}}></span>
        </nav>
      </div> */}
      
      <div className="container">
        <div className={`${styles["card_styles"]}`}>
          <div className="position-relative">
            
            <Image
              className={`${styles["img_styles"]} w-100 mb-md-5 mb-3`}
              src={CardBannerdata?.featured_image}
              alt={"Jaro Education"}
              width={1000}
              height={483}
            />
            {/* logs below  */}
            {/* <div className={`${styles["jarologo_div"]} jsfind-element`}>
              <Image
                className={`${styles[""]} `}
                src={jarologo}
                alt={"jaro_logo"}
              />
            </div> */}
            {/* <div className={`${styles['card_position_content']} jsfind-element`}>
                            <p>{CardBannerdata?.tag}</p>
                            <h1>{CardBannerdata?.banner_heading}</h1>
                            <p>{CardBannerdata?.short_description}</p>
                        </div> */}
          </div>
          <div className={`${styles.card_below_content} jsfind-element`}>
            {/* Add your custom content here */}
            <div className={`${styles.tag_date}`}>
              <div className={styles.tags_p}>
                <div
                  dangerouslySetInnerHTML={{
                    __html: `${CardBannerdata?.topics}`,
                  }}></div>
              </div>
              <div
                className={styles.date}
                dangerouslySetInnerHTML={{
                  __html: `${CardBannerdata?.date}`,
                }}></div>
            </div>
            <h1
              className="mb-3"
              dangerouslySetInnerHTML={{
                __html: `${CardBannerdata?.title}`,
              }}></h1>
            <div
              // className="mb-5"
              dangerouslySetInnerHTML={{
                __html: `${CardBannerdata?.shortdescription}`,
              }}></div>
          </div>
        </div>
      </div>
      {/* <h2>End blog Dretials section</h2> */}
    </section>
  );
};

export default BlogDetailsCard;