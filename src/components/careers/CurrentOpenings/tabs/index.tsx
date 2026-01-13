import React, { useState } from "react";
import Tab from "react-bootstrap/Tab";
import Tabs from "react-bootstrap/Tabs";
import { Opening } from "@/type/career";
import OpeningsContent from "./tabsContent";
import styles from "./tabsContent/tabcontent.module.scss";
import styleopening from "../current-openings.module.scss";

interface TabsComponentProps {
  openings: Opening[]; // Ensure it's an array
}

const TabsComponent: React.FC<TabsComponentProps> = ({ openings = [] }) => { 
  const [activeKey, setActiveKey] = useState("all");

  // Ensure openings is an array before processing
  const allJobs = Array.isArray(openings) ? openings.flatMap(({ jobs }) => jobs) : [];

  // Extract jobType, joblevel, and location as categories and ensure they are strings
  const allCategories: string[] = [...new Set(
    allJobs
      .flatMap((job) => [
        job.jobType?.trim(),
        job.joblevel?.trim(),
        job.location?.trim(),
      ])
      .filter((category): category is string => typeof category === "string" && category.length > 0) // Ensure valid strings
  )];

  return (
    <div className={`${styleopening['jar-tabs-container']}`}>
      <div className={`${styleopening["tab-navigation"]} jar-bginfo jar-tabs-openings mb-3 mb-md-0`}>
        <h2 className={`raleway-ff fs-24 mb-4 ${styleopening["tab-navigation__heading"]} d-none d-md-block`}>Filters</h2>
        <Tabs
          id="opening-tabs"
          className={`jar-tabs-overide--vr ${styles["jar-openingtabs"]}`}
          activeKey={activeKey}
          onSelect={(k) => setActiveKey(k || "all")}
        >
          <Tab eventKey="all" title="All" />
          {openings.length > 0 ? (
            openings.map(({ tabtitle, eventKey }) => (
              <Tab key={eventKey} eventKey={eventKey} title={tabtitle} />
            ))
          ) : (
            <Tab eventKey="none" title="No Openings Available" disabled />
          )}
        </Tabs>
      </div>

      <div className={styles["tab-content"]}>
        {activeKey === "all" ? (
          <OpeningsContent 
            key="all" 
            heading="All Openings" 
            jobinfo={allJobs} 
            availableCategories={allCategories} 
          />
        ) : (
          openings.map(({ eventKey, heading, jobs }) =>
            activeKey === eventKey && (
              <OpeningsContent
                key={eventKey}
                heading={heading}
                jobinfo={jobs || []} 
                availableCategories={jobs ? [...new Set(
                  jobs
                    .flatMap((job) => [
                      job.jobType?.trim(),
                      job.joblevel?.trim(),
                      job.location?.trim(),
                    ])
                    .filter((category): category is string => typeof category === "string" && category.length > 0) // Ensure valid strings
                )] : []}
              />
            )
          )
        )}
      </div>
    </div>
  );
};

export default TabsComponent;




// backup

// import React, { useState } from "react";
// import Tab from "react-bootstrap/Tab";
// import Tabs from "react-bootstrap/Tabs";
// import { Opening } from "@/type/career";
// import OpeningsContent from "./tabsContent";
// import styles from "./tabsContent/tabcontent.module.scss";
// import styleopening from "../current-openings.module.scss";

// interface TabsComponentProps {
//   openings: Opening[];
// }

// const TabsComponent: React.FC<TabsComponentProps> = ({ openings }) => {
//   const [activeKey, setActiveKey] = useState("all");

//   // Combine all job openings for "All" tab
//   const allJobs = openings.flatMap(({ jobs }) => jobs);

//   // Extract unique categories for the "All" tab
//   const allCategories = [...new Set(allJobs.map((job) => job.category))];

//   return (
//     <div className={`${styleopening['jar-tabs-container']}`}>
//       <div className={`${styleopening["tab-navigation"]} jar-bginfo jar-tabs-openings mb-3 mb-md-0`}>
//         <h2 className={`raleway-ff fs-24 mb-4 ${styleopening["tab-navigation__heading"]} d-none d-md-block`}>Filters</h2>
//         <Tabs
//           id="opening-tabs"
//           className={`jar-tabs-overide--vr ${styles["jar-openingtabs"]}`}
//           activeKey={activeKey}
//           onSelect={(k) => setActiveKey(k || "all")}
//         >
//           <Tab eventKey="all" title="All" />
//           {openings.map(({ tabtitle, eventKey }) => (
//             <Tab key={eventKey} eventKey={eventKey} title={tabtitle} />
//           ))}
//         </Tabs>
//       </div>

//       <div className={styles["tab-content"]}>
//         {activeKey === "all" ? (
//           <OpeningsContent key="all" heading="All Openings" jobinfo={allJobs} availableCategories={allCategories} />
//         ) : (
//           openings.map(({ eventKey, heading, jobs }) =>
//             activeKey === eventKey && (
//               <OpeningsContent
//                 key={eventKey}
//                 heading={heading}
//                 jobinfo={jobs}
//                 availableCategories={[...new Set(jobs.map((job) => job.category))]} // Extract only relevant categories for each tab
//               />
//             )
//           )
//         )}
//       </div>
//     </div>
//   );
// };

// export default TabsComponent;

