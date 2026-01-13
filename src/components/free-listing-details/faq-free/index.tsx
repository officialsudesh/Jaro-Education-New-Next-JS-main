import React from "react";
import { useFreeCourseContext } from "@/store/free-course-listing-context";
import FAQ from "@/components/course-details/FAQ";

const FreeFaq = () => {
  const { filteredData } = useFreeCourseContext();
  return (
    <>
      {filteredData.data && (
        <FAQ
          heading_faq={filteredData.data.faq.heading_faq}
          sub_heading_faq={filteredData.data.faq.sub_heading_faq}
          cards={filteredData.data.faq.cards as []}
        />
      )}
    </>
  );
};

export default FreeFaq;
