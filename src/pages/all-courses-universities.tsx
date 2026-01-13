import AssistanceForm from "@/components/filter-course-universities/assistance-form";
import Upskills from "@/components/filter-course-universities/upskills";

import AllFilterCompo from "@/components/filter-course-universities/all-filter-compo";
import HeroCourse from "@/components/filter-course-universities/hero";
import {useCoursesUniversity} from "@/store/courses-universities-context";
import MetaSeo from "@/layout/metaSeo";
import {useEffect, useState} from "react";
// import useAllCoursesUniversityFilter from "@/hooks/allcoursesUniversitiesFilter";
const AllCoursesUnivercities: React.FC = () => {
  const {filteredData} = useCoursesUniversity();
  // console.log(filteredData.data, "filteredData");
  const [fullUrl, setFullUrl] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setFullUrl(window.location.href);
    }
  }, []);

  return (
    <>
      <MetaSeo
        title={
          filteredData.data?.seo?.seo?.seo_title || "All Courses Universities"
        }
        description={
          filteredData?.data?.seo?.seo?.seo_title ||
          "Explore top online degrees & executive programs from leading institutes. Jaro Education connects you to the best."
        }
        keywords={
          filteredData.data?.seo?.seo?.seo_title ||
          "Explore top online degrees & executive programs from leading institutes. Jaro Education connects you to the best."
        }
        conicalUrl={fullUrl}
        schemaData={
          "Explore top online degrees & executive programs from leading institutes. Jaro Education connects you to the best."
        }>
        {filteredData.data && (
          <HeroCourse heroData={filteredData.data.bannerdata} />
        )}
        {filteredData && <AllFilterCompo />}
        {filteredData.data && (
          <Upskills
            heading={filteredData.data.skills.heading}
            subheading={filteredData.data.skills.short_description}
            tabsArr={filteredData.data.skills.list as []}
          />
        )}
        {filteredData.data && (
          <AssistanceForm
            heading={filteredData.data.need_assistace.heading}
            short_description={
              filteredData.data.need_assistace.short_description
            }
            timing={filteredData.data.need_assistace.timing}
            image={filteredData.data.need_assistace.image}
            cards={filteredData.data.need_assistace.cards as []}
            checkboxs_data={
              filteredData.data.need_assistace.checkboxs_data as []
            }
            city_dropdown={filteredData.data.need_assistace.city_dropdown as []}
          />
        )}
      </MetaSeo>
    </>
  );
};

export default AllCoursesUnivercities;
