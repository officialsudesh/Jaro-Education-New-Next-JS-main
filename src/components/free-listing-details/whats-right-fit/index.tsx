import FindSolution from "@/components/homepage/find-solution";
import { useFreeCourseContext } from "@/store/free-course-listing-context";
import React from "react";

const WhatsRightFit = () => {
  const { filteredData } = useFreeCourseContext();
  return (
    <>
      {filteredData.data && (
        <FindSolution findData={filteredData.data.findwhat_section} />
      )}
    </>
  );
};

export default WhatsRightFit;
