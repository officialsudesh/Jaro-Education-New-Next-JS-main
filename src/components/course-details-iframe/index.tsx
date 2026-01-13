import React from "react";

interface CourseIframeProps {
  content: string;
  fullUrl: string;
  utmFullData: {
    utm_source: string | null;
    utm_medium: string | null;
    utm_content: string | null;
    utm_campaign: string | null;
    utm_keyword: string | null;
    utm_term: string | null;
    utm_adgroup: string | null;
    gclid: string | null;
  };
}

const CourseIframe: React.FC<CourseIframeProps> = ({
  content,
  fullUrl,
  utmFullData,
}) => {
  // console.log("Ram",utmFullData)

  const encodedPageUrl = encodeURIComponent(fullUrl);

  // Build query params from utmData
  const utmQuery = new URLSearchParams();
  Object.entries(utmFullData).forEach(([key, value]) => {
    if (value) {
      utmQuery.append(key, value);
    }
  });

  // Final iframe src with UTMs
  const iframeSrc = `${content}${
    content.includes("?") ? "&" : "?"
  }${utmQuery.toString()}&source_url=${encodedPageUrl}`;

  return (
    <div
      className="custom-iframe"
      style={{
        height: "100vh",
        width: "100vw",
        overflow: "hidden",
      }}
    >
      <iframe
        src={iframeSrc}
        style={{
          border: "none",
          height: "100%",
          width: "100%",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      />
    </div>
  );
};

export default CourseIframe;
