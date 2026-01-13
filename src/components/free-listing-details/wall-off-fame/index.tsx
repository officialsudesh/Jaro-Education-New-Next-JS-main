import React from "react";
import { Container } from "react-bootstrap";
// import Image from "next/image";
// import { AiFillLike } from "react-icons/ai";
import styles from "./wallofffame.module.scss";
// import StarBanner from "@/components/course-details/banner/university/starBanner";
import { useFreeCourseContext } from "@/store/free-course-listing-context";
import useAnimateSections from "@/hooks/ScrollAnimate";
// import TestimonialEmbed from "./walloffame-irame";
import FreeCourseWallOfFame from "./free-course-wall-of-love";

const WallOffFame = () => {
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
  const { filteredData } = useFreeCourseContext();
  return (
    <section className={`mb-md-4 ${styles.wall_off}`}>
      {" "}
      <Container>
        {filteredData.data && (
          <h3 className={`text-center fw-bold mb-4 ${styles.wall_heading}`}>
            {filteredData.data.team.heading}
          </h3>
        )}
        {/* <div className={`${styles.card_parent}`}>
          {filteredData.data &&
            filteredData.data.team.cards.map((itm, idx) => (
              <>
                <div className="wall-element">
                  <div
                    key={idx}
                    className={` ${styles.card} p-4 position-relative d-inline-block`}
                  >
                    <Image
                      src={itm.image}
                      className={` ${styles.logo_img}`}
                      alt="#"
                      width={75}
                      height={75}
                    />
                    <div className="d-flex justify-content-end w-100">
                      <StarBanner
                        rating={parseInt(itm.rating) || 4.5}
                        width={85}
                        height={18}
                        fill="#3E66DF"
                      />
                    </div>
                    <div className={styles.card_body}>
                      <p className={styles.cardText}>{itm.content}</p>
                      <div className="d-flex gap-1 justify-content-between mt-4 pt-2">
                        <div>
                          <h3 className={`fw-bolder ${styles.name}`}>
                            {itm.name}
                          </h3>
                          <p className={styles.consultant}>{itm.designation}</p>
                        </div>
                        <div className="ml-auto d-flex gap-2 align-items-center">
                          <Image
                 src={logo.src}
                 className={` ${styles.like}`}
                 alt="#"
                 width={25}
                 height={25}
               />
                          <AiFillLike color="rgb(20, 110, 190)" />
                          <p className={`${styles.like_text} fw-bolder`}>
                            testimonial
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ))}
        </div> */}
        <div>
          {/* <TestimonialEmbed /> this is for  */}
          <FreeCourseWallOfFame />
        </div>
      </Container>
    </section>
  );
};

export default WallOffFame;
