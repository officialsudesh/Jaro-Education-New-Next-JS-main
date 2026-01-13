import React, { useEffect, useRef, } from "react";
import styles from "./yourpath.module.scss";
// import Row from 'react-bootstrap/esm/Row'
// import { Col } from 'react-bootstrap'
import { YourProps } from "@/type/in-demand-course";
import useAnimateSections from "@/hooks/ScrollAnimate";

const Yourpath: React.FC<YourProps> = ({ heading, cards }) => {
  const animations = [
    {
      selector: ".your-element",
      yOffset: 100,
      duration: 1.3,
      delay: 0.3,
    },
  ];

  useAnimateSections(animations);

  const solidRef = useRef<SVGPathElement>(null);
  const dottedRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const solid = solidRef.current;
    const dotted = dottedRef.current;
    if (!solid || !dotted) return;
    const pathLength = solid.getTotalLength();
    solid.style.strokeDasharray = pathLength.toString();
    solid.style.strokeDashoffset = pathLength.toString();
    dotted.style.opacity = "1";
    const section = document.querySelector(`.${styles.yourpathgrid}`);
    if (!section) return;
    const handleScroll = () => {
      const sectionRect = section.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const scrollProgress = Math.min(
        1,
        Math.max(
          0,
          (windowHeight - sectionRect.top) / (windowHeight + sectionRect.height)
        )
      );
      // Speed up the animation
      const fastProgress = Math.min(1, scrollProgress * 1.3);
      const drawLength = pathLength * fastProgress;
      solid.style.strokeDashoffset = (pathLength - drawLength).toString();
      // Fade out dotted path gradually
      // dotted .style.opacity = `${1 - fastProgress}`;
    };
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []); 
  
  return (
    <section className={`${styles.yourpath} my-5 `}>
      <div className="container">
        <h2 className="text-center" dangerouslySetInnerHTML={{ __html: `${heading}` }}></h2>

        
          <div className={`${styles.svgggcontainerrr} d-md-block d-none`}>
            <div className={`${styles.svgcontainer} `}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 209 1031" fill="none">
                <path
                  ref={dottedRef}
                  d="M1 0.5L165.257 42.1595C186.344 47.5076 196.063 71.8851 184.44 90.2745L22.7311 346.119C11.6604 363.634 19.9013 386.892 39.5299 393.529L157.742 433.504C180.564 441.222 186.995 470.44 169.522 487.026L33.1136 616.515C17.2974 631.529 20.8035 657.619 40.0223 667.925L169.185 737.186C188.344 747.46 191.902 773.437 176.211 788.484L38.4349 920.602C21.2498 937.082 27.4386 965.888 49.8757 973.854L208 1030"
                  stroke="#F63D44"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="9 9"
                  className={styles.dottedPath}
                />
                <path
                  ref={solidRef}
                  d="M1 0.5L165.257 42.1595C186.344 47.5076 196.063 71.8851 184.44 90.2745L22.7311 346.119C11.6604 363.634 19.9013 386.892 39.5299 393.529L157.742 433.504C180.564 441.222 186.995 470.44 169.522 487.026L33.1136 616.515C17.2974 631.529 20.8035 657.619 40.0223 667.925L169.185 737.186C188.344 747.46 191.902 773.437 176.211 788.484L38.4349 920.602C21.2498 937.082 27.4386 965.888 49.8757 973.854L208 1030"
                  stroke="#F63D44"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={styles.solidPath}
                />
              </svg>
            </div>
          </div>

        
          <div id="timelineContainer" className={`${styles.yourpathgrid} position-relative d-flex flex-wrap justify-content-between`}>
            {cards.map((card, index) => (
              <>
                <div key={index} className={`${styles.yourcard} position-relative`}>
                  <div className="text-center">
                    <span>{card.cardsnums}</span>
                  </div>
                  <h4 className="fs-18 text-center">{card.title}</h4>
                  <div dangerouslySetInnerHTML={{ __html: card.points }} />
                </div>
              </>
            ))}
          </div>
   
      </div>
      <div className="rightgradient h-100"></div>
    </section>
  );
};

export default Yourpath;
