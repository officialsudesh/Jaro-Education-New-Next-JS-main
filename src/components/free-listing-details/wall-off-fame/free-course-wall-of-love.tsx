// components/FreeCourseWallOfFame.tsx
import { useEffect, useRef } from "react";

const FreeCourseWallOfFame: React.FC = () => {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  useEffect(() => {
    const loadScript = () => {
      const existingScript = document.getElementById("iframeResizerScript");
      if (existingScript) {
        if (typeof window.iFrameResize === "function") {
          window.iFrameResize(
            { log: false, checkOrigin: false },
            iframeRef.current!
          );
        }
        return;
      }

      const script = document.createElement("script");
      script.src = "https://testimonial.to/js/iframeResizer.min.js";
      script.id = "iframeResizerScript";
      script.async = true;
      script.onload = () => {
        if (typeof window.iFrameResize === "function") {
          window.iFrameResize(
            { log: false, checkOrigin: false },
            iframeRef.current!
          );
        }
      };

      document.body.appendChild(script);
    };

    loadScript();
  }, []);

  return (
    <section className="secPad">
      <iframe
        ref={iframeRef}
        id="testimonialto-jaro-education2-tag-all-light-animated"
        src="https://embed-v2.testimonial.to/w/jaro-education2?animated=on&horizontal=on&theme=light&shadowColor=ffffff&speed=1&hideDate=on&reverse=on&rows=2&tag=all&showHeartAnim"
        width="100%"
        height="800px"
        frameBorder="0"
        scrolling="no"
        style={{ border: "none" }}
        loading="lazy"
      />
    </section>
  );
};

export default FreeCourseWallOfFame;
