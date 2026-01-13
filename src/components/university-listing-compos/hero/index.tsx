import React from "react";
import { Container } from "react-bootstrap";
import Link from "next/link";
import Image from "next/image";
import { bannerProps } from "@/type/universitylisting";
import styles from "./uni_listing.module.scss";
import useAnimateSections from "@/hooks/ScrollAnimate";
// import StudentHelpFormCanvas from "@/components/student-greivance/student-help-form-canvas";

const Hero: React.FC<{ bannerData: bannerProps }> = ({ bannerData }) => {
  const animations = [
    {
      selector: ".ul-element",
      yOffset: 100,
      duration: 1.2,
      delay: 0.4,
    },
  ];

  useAnimateSections(animations);
  // const [show, setShow] = useState(false);
  // const handleShow = () => setShow(true);
  return (
    <section className="secPad mt-4 pt-md-2">
      <div className="rightgradient"></div>
      <div className="leftgradient"></div>
      <Container>
        <div className={styles.university}>
          {/* <figure> */}
          <Image
            alt="img"
            src={bannerData.image}
            width={1000}
            height={600}
            className="img-fluid"
          />
          {/* </figure> */}
          <div className={`text-center ${styles.university__wrapper}`}>
            <h1
              className="fw-semibold mb-2 ul-element"
              dangerouslySetInnerHTML={{ __html: `${bannerData.title}` }}
            ></h1>
            <p
              className="fs-20 text-white mb-4 pb-md-3 ul-element"
              dangerouslySetInnerHTML={{
                __html: `${bannerData.shortdescription}`,
              }}
            ></p>
            <div
              className={`d-flex gap-3 justify-content-center align-items-center ul-element ${styles.university_btns}`}
            >
              {/* <Link className="btnView " href={bannerData.cta_url}>
                {bannerData.cta_text}
              </Link> */}
              {/* <div className="btnView pointer">{bannerData.cta_text}</div> */}
              <Link className="btnView pointer" href={`#scollTop-tabs`}>
                {bannerData.cta_text}
              </Link>
              <Link className="btnwhite " href={bannerData.contact_url}>
                {bannerData.contact_text}
              </Link>
            </div>
          </div>
        </div>
      </Container>
      {/* <StudentHelpFormCanvas
        show={show}
        handleClose={() => setShow(false)}
        handleShow={() => handleShow}
      /> */}
    </section>
  );
};

export default Hero;
