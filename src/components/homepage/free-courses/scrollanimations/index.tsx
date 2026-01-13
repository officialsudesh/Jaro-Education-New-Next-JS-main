// import React, { useEffect } from "react";
// import { Col, Row } from "react-bootstrap";
// import { FreeAnimtions } from "./freeScrollAnimation";
// import { FreeScrollMiddle } from "./freeScrollMiddle";
// import { FreeScrollRight } from "./FreeScrollRight";
// import { SectionTitleFreeCource } from "./headingCompo";
// import styles from "../../free-courses/freecourses.module.scss";

// interface Course {
//   post_title: string;
//   tags: string;
//   wait_cta_link_text: string;
//   wait_cta_url: string;
//   featured_image: string;
//   degree_text: string;
//   specialization_category: string;
//   duration_years: string;
// }

// interface freeCourseProps {
//   heading: string;
//   cardsAnimationData: Course[];
// }

// const FreeCourseAnimation = ({
//   cardsAnimationData,
//   heading,
// }: freeCourseProps) => {
//   useEffect(() => {
//     const isPageRefreshed = sessionStorage.getItem(
//       "corporate-connect-refreshed"
//     );

//     if (!isPageRefreshed) {
//       // Refresh the page
//       sessionStorage.setItem("corporate-connect-refreshed", "true");
//       window.location.reload();
//     }

//     return () => {
//       // Optionally clear the session storage when the component unmounts
//       sessionStorage.removeItem("corporate-connect-refreshed");
//     };
//   }, []);
//   if (!cardsAnimationData || cardsAnimationData.length === 0) {
//     return null; // Render nothing if there's no data
//   }

//   const arrSizes = Math.ceil(cardsAnimationData.length / 3) || 1;
//   const firstArr = cardsAnimationData.slice(0, arrSizes);
//   const secondArr = cardsAnimationData.slice(arrSizes, arrSizes * 2);
//   const thirdArr = cardsAnimationData.slice(arrSizes * 2);

//   return (
//     <section className={`${styles.free_component}  secPad d-lg-block d-none`}>
//       <div className="tertiary-container mxw-1144">
//         <SectionTitleFreeCource titletext={heading} />
//         <Row>
//           <Col md={4}>
//             <FreeAnimtions coursesArr={firstArr as []} />
//           </Col>
//           <Col md={4}>
//             <FreeScrollMiddle coursesArr={secondArr as []} />
//           </Col>
//           <Col md={4}>
//             <FreeScrollRight coursesArr={thirdArr as []} />
//           </Col>
//         </Row>
//       </div>
//     </section>
//   );
// };

// export default FreeCourseAnimation;
import React, { useEffect, useState } from "react";
import { Col, Row } from "react-bootstrap";
import { FreeAnimtions } from "./freeScrollAnimation";
import { FreeScrollMiddle } from "./freeScrollMiddle";
import { FreeScrollRight } from "./FreeScrollRight";
import { SectionTitleFreeCource } from "./headingCompo";
import styles from "../../free-courses/freecourses.module.scss";
import Link from 'next/link';

interface Course {
  post_title: string;
  tags: string;
  wait_cta_link_text: string;
  wait_cta_url: string;
  featured_image: string;
  degree_text: string;
  specialization_category: string;
  duration_years: string;
}

interface freeCourseProps {
  heading: string;
  cardsAnimationData: Course[];
}

const FreeCourseAnimation = ({
  cardsAnimationData,
  heading,
}: freeCourseProps) => {
  const [shouldAnimate, setShouldAnimate] = useState(false);

  // //view all courses router
  // const router = useRouter();
  // const isHomePage = router.pathname === '/';

  useEffect(() => {
    const isPageRefreshed = sessionStorage.getItem(
      "corporate-connect-refreshed"
    );

    if (!isPageRefreshed) {
      sessionStorage.setItem("corporate-connect-refreshed", "true");
      setShouldAnimate(true);
    } else {
      setShouldAnimate(true);
    }

    return () => {
      sessionStorage.removeItem("corporate-connect-refreshed");
    };
  }, []);

  // If there's no data, render nothing
  if (!cardsAnimationData || cardsAnimationData.length === 0) {
    return null;
  }

  // Calculate data splits for columns
  const arrSizes = Math.ceil(cardsAnimationData.length / 3) || 1;
  const firstArr = cardsAnimationData.slice(0, arrSizes);
  const secondArr = cardsAnimationData.slice(arrSizes, arrSizes * 2);
  const thirdArr = cardsAnimationData.slice(arrSizes * 2);

  return (
    <section className={`${styles.free_component} secPad d-lg-block d-none`}>
      <div className="tertiary-container mxw-1144">
        <SectionTitleFreeCource titletext={heading} />
        <Row>
          <Col md={4}>
            <FreeAnimtions
              coursesArr={firstArr as []}
              shouldAnimate={shouldAnimate}
            />
          </Col>
          <Col md={4}>
            <FreeScrollMiddle
              coursesArr={secondArr as []}
              shouldAnimate={shouldAnimate}
            />
          </Col>
          <Col md={4}>
            <FreeScrollRight
              coursesArr={thirdArr as []}
              shouldAnimate={shouldAnimate}
            />
          </Col>
        </Row>
          <div className="text-center mt-md-5">
            <Link href={"/free-online-courses"} className="btnBlueOrg">
              <span className="labelUp">View All Free Courses</span>
              <span className="labelUp">View All Free Courses</span>
            </Link>
          </div>
      </div>
    </section>
  );
};

export default FreeCourseAnimation;
