import React from "react";
import ConfusedStill from "@/components/course-details/confusedStill";
import FindSolution from "@/components/homepage/find-solution";
import MetaSeo from "@/layout/metaSeo";
import {useUFContext} from "@/store/university-finder-context";
import TrendingSwiper from "../../components/homepage/trending-courses/trendingswiper";

const UniversityResult = () => {
  const {filteredData, loading, filters} = useUFContext();
  // console.log(filters, filteredData, "data")

  return (
    <MetaSeo
      title={"JE | Results"}
      description={"JE | Results"}
      conicalUrl="/all-courses-universities">
      {loading
        ? "loading"
        : filteredData?.data && (
            <>
              <h3 className="text-center fw-semibold headSelection raleway-ff pt-4">
                {filteredData.data.courses_heading}
              </h3>
              <p className="text-center fs-24 raleway-ff fw-medium opacity-75 mb-md-5 mb-4 mt-3">
                {filteredData.data.message}
              </p>
              <TrendingSwiper
                course_heading={filteredData.data.courses_heading}
                short_description={filteredData.data.short_description}
                courses={filteredData.data.courses as []}
              />
              <section className="mt-4 mt-md-5 secPad">
                <ConfusedStill
                  heading_still={
                    filteredData.data.still_confused?.heading_still
                  }
                  short_still={filteredData.data.still_confused?.short_still}
                  image={filteredData.data.still_confused?.image}
                  cta_url_still={
                    filteredData.data.still_confused?.cta_url_still
                  }
                  cta_text_still={
                    filteredData.data.still_confused?.cta_text_still
                  }
                />
              </section>
              <FindSolution findData={filteredData.data.findwhat_section} />
            </>
          )}
    </MetaSeo>
  );
};

export default UniversityResult;
