import React from "react";
import Image from "next/image";
import Link from "next/link";
import {Container} from "react-bootstrap";
import {BootcampBannerProps} from "@/type/bootcamp";
import styles from "./bootcampBanner.module.scss";
import useAnimateSections from "@/hooks/ScrollAnimate";

const BootcampBanner: React.FC<BootcampBannerProps> = ({
  title,
  shortdescription,
  image,
  cta_text,
  cta_url,
  contact_text,
  contact_url,
}) => {
  const animations = [
    {
      selector: ".bootcamp-gsap-element",
      yOffset: 100,
      duration: 1.5,
      delay: 0.5,
    },
  ];
  useAnimateSections(animations);

  return (
    <section className={`${styles.bootcampBanner} mt-3 secPad`}>
      <Container>
        <div
          className={`${styles.bannerContent} position-relative bootcamp-gsap-element`}>
          <figure>
            <Image
              className={`${styles.BannerIcon} img-fluid w-100`}
              width={1380}
              height={420}
              src={image}
              alt={"Jaro Education"}
            />
          </figure>
          <div className={`${styles.bannerItems}`}>
            <h3
              className="bootcamp-gsap-element"
              dangerouslySetInnerHTML={{__html: `${title}`}}></h3>
            <p className="bootcamp-gsap-element">{shortdescription}</p>
            <div className="d-md-flex justify-content-center gap-3 bootcamp-gsap-element">
              <Link href={cta_url} className="btnView mb-md-0 mb-3">
                {cta_text}
              </Link>
              <Link href={contact_url} className="btnwhite">
                {contact_text}
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default BootcampBanner;
