import React, { useEffect, useState } from "react";
import styles from "./careersec.module.scss";
import { Container } from "react-bootstrap";
import Link from "next/link";
import CareersVideo from "./careersVdo";
import useAnimateSections from "@/hooks/ScrollAnimate";
import { useRouter } from "next/router";

// import useAnimateSections from "@/hooks/ScrollAnimate";
// import { careerProps } from "@/type/interface";
interface careerProps {
  heading: string;
  videourl: string;
  thumbanilImg: string;
  description: string;
  cta_name: string;
  ctaLink: string;
}

const CareersSection: React.FC<careerProps> = ({
  videourl,
  thumbanilImg,
  heading,
  description,
  cta_name,
  ctaLink,
}) => {
  const animations = [
    {
      selector: ".jscareer-element",
      yOffset: 100,
      duration: 1.5,
      delay: 0.5,
    },
  ];

  useAnimateSections(animations);
  // console.log(videourl, "videourl");

  const router = useRouter();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);
  const isInvestorPage =
    isClient && router.pathname.includes("/investor-relations");

  return (
    <section className="secPad jscareer-element pt-5">
      <div className="rightgradient"></div>
      <Container>
        <div className={`${styles.careersVdo}`}>
          {!isInvestorPage && (
            <div className={`${styles.careersVdo__content} `}>
              <div className={`${styles.careersVdo__content__wrap}`}>
                <div className={`${styles.careersVdo__content__wrap__texts} `}>
                  {heading &&<h4
                    className=" raleway-ff jscareer-element"
                    dangerouslySetInnerHTML={{ __html: `${heading}` }}
                  ></h4>}{description &&
                  <p className="fs-20 jscareer-element">{description}</p>}
                 {cta_name && <div className="jscareer-element">
                    <Link
                    // ${ctaLink}
                      href={`#next-section`}
                      className="btnBlueOrg mt-2 md-mt-4"
                    >
                      <span className="labelUp">{cta_name}</span>
                      <span className="labelUp"> {cta_name}</span>
                    </Link>
                  </div>}
                </div>
              </div>
            </div>
          )}
          <CareersVideo videourl={`${videourl}`} thumbanil={thumbanilImg} />
        </div>
      </Container>
    </section>
  );
};

export default CareersSection;
