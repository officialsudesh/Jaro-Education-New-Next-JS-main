import Hero from "@/components/university-listing-compos/hero";
import { useFreeCourseContext } from "@/store/free-course-listing-context";
import React from "react";

const HeroFree = () => {
  const { filteredData } = useFreeCourseContext();
  return (
    <>
      {filteredData.data && <Hero bannerData={filteredData.data.bannerdata} />}
    </>
  );
};

export default HeroFree;
