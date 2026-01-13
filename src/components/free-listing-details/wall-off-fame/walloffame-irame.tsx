// components/TestimonialEmbed.tsx
import { useEffect, useRef } from "react";

const TestimonialEmbed: React.FC = () => {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  useEffect(() => {
    const loadScript = () => {
      const existingScript = document.getElementById("iframeResizerScript");
      if (existingScript) {
        // If already loaded, run the resize logic again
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
        id="testimonialto-jaro-education-reviews-tag-all-light"
        src="https://embed-v2.testimonial.to/w/jaro-education-reviews?theme=light&card=base&loadMore=on&initialCount=20&hideDate=on&tag=all&cc=off"
        scrolling="no"
        width="100%"
        style={{ border: "none", height: "100%" }}
      />
    </section>
  );
};

export default TestimonialEmbed;
