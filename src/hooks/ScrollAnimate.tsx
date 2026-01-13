// hooks/useAnimateSections.ts
// import { useEffect } from "react";
// import { gsap, AnimationConfig } from "@/type/triggerimport";

// const useAnimateSections = (animations: AnimationConfig[]) => {
//   useEffect(() => {
//     animations.forEach(({ selector, yOffset, duration, delay }) => {
//       // Select elements that do not have data-ignore="true"
//       document
//         .querySelectorAll(`${selector}:not([data-ignore="true"])`)
//         .forEach((element) => {
//           // Apply GSAP animation to each element
//           gsap.from(element, {
//             opacity: 0,
//             y: yOffset,
//             ease: "power4.out",
//             duration: duration,
//             delay: delay,
//             stagger: {
//               amount: 0.3,
//             },
//             scrollTrigger: {
//               trigger: element,
//               start: "top 95%",
//               once: true,
//             },
//           });
//         });
//     });
//   }, [animations]);
// };

// export default useAnimateSections;

import { useEffect, useRef } from "react";
import { gsap, AnimationConfig } from "@/type/triggerimport";

const useAnimateSections = (animations: AnimationConfig[]) => {
  const isInitialized = useRef(false); // Prevent multiple initializations

  useEffect(() => {
    if (isInitialized.current) return; // Skip if already initialized
    isInitialized.current = true;

    animations.forEach(({ selector, yOffset, duration, delay }) => {
      document
        .querySelectorAll(`${selector}:not([data-ignore="true"])`)
        .forEach((element) => {
          gsap.from(element, {
            opacity: 0,
            y: yOffset,
            ease: "power4.out",
            duration: duration,
            delay: delay,
            stagger: {
              amount: 0.3,
            },
            scrollTrigger: {
              trigger: element,
              start: "top 95%",
              once: true, // Ensures animation runs only once
            },
          });
        });
    });
  }, [animations]);
};

export default useAnimateSections;
