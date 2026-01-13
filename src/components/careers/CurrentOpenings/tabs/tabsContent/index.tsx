// import React, { useState } from "react";
// import styles from "./tabcontent.module.scss";
// import JobAccordion from "../../OpeningAccordion";
// import { JobOpening } from "@/type/career";

// interface OpeningsContentProps {
//   heading: string;
//   jobinfo: JobOpening[];
// }


// const categories = [
//   { id: "part-time", name: "Part-time" },
//   { id: "full-time", name: "Full-time" },
//   { id: "hr", name: "HR" },
//   { id: "sales", name: "Sales" },
//   { id: "india", name: "India" },
//   { id: "mid-level", name: "Mid-Level" },
//   { id: "fresher", name: "Fresher" },
//   { id: "remote", name: "Remote" },
//   { id: "internship", name: "Internship" },

// ];

// const OpeningsContent: React.FC<OpeningsContentProps> = ({ jobinfo}) => {

//   const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
//   const [showAllCategories, setShowAllCategories] = useState(false);

//   const filteredJobs = selectedCategory
//   ? jobinfo.filter((job) => job.category.toLowerCase() === selectedCategory.toLowerCase())
//   : jobinfo;

//   return (
//     <div className={styles["jar-tabresults-wraper"]}>
//       <div className={styles["jar-categories-container"]}>
//       {categories.slice(0, showAllCategories ? categories.length : 5).map((category) => (
//           <button
//             key={category.id}
//             className={`${styles["category-button"]} ${selectedCategory === category.id ? styles["active"] : ""}`}
//             onClick={() => setSelectedCategory(selectedCategory === category.id ? null : category.id)}
//           >
//             {category.name}
//           </button>
//         ))}

//         {/* See More Button */}
//         <a className={styles["jar-seemore"]} onClick={() => setShowAllCategories(!showAllCategories)}>
//         {showAllCategories ? "See Less" : "See More"}
//         </a>
//         </div>
//       <JobAccordion jobinfo={filteredJobs} />
//     </div>
//   );
// };

// export default OpeningsContent;

// import React, { useState, useEffect } from "react";
// import styles from "./tabcontent.module.scss";
// import JobAccordion from "../../OpeningAccordion";
// import { JobOpening } from "@/type/career";

// interface OpeningsContentProps {
//   heading: string;
//   jobinfo: JobOpening[];
//   availableCategories: string[];
// }

// const OpeningsContent: React.FC<OpeningsContentProps> = ({ jobinfo, availableCategories }) => {

//   const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
//   const [showAllCategories, setShowAllCategories] = useState(false);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [isFocused, setIsFocused] = useState(false);
//   const [filteredJobs, setFilteredJobs] = useState<JobOpening[]>(jobinfo);

//   // Reset filters when `jobinfo` changes, but keep `selectedCategory`
//   useEffect(() => {
//     setFilteredJobs(jobinfo);
//   }, [jobinfo]);

//   // Handle filtering logic
//   useEffect(() => {
//     let updatedJobs = jobinfo;

//     if (selectedCategory) {
//       updatedJobs = updatedJobs.filter((job) => job.category.toLowerCase() === selectedCategory.toLowerCase());
//     }

//     if (searchQuery.trim() !== "") {
//       updatedJobs = updatedJobs.filter((job) =>
//         job.job_title.toLowerCase().includes(searchQuery.toLowerCase()) ||
//         job.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
//         job.category.toLowerCase().includes(searchQuery.toLowerCase())
//       );
//     }

//     setFilteredJobs(updatedJobs);
//   }, [searchQuery, selectedCategory, jobinfo]);

//   return (
//     <div className={styles["jar-tabresults-wraper"]}>
//       {/* Search Input Group */}
//       <div className={styles["jar-search-group"]}>
//         <div className={`${styles["search-container"]} ${isFocused ? styles["expanded"] : ""} fs-16`}>
//           <input
//             type="text"
//             className={styles["search-bar"]}
//             placeholder="Search jobs or using tags"
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//             onFocus={() => setIsFocused(true)}
//             onBlur={() => setIsFocused(false)}
//           />
//           {searchQuery && (
//             <button className={styles["clear-button"]} onClick={() => setSearchQuery("")}>
//               ✖
//             </button>
//           )}
//         </div>
//         <button className={`${styles["search-button"]} btnView jar-btn-lg`} onClick={() => setSearchQuery(searchQuery.trim())}>
//           Find Jobs
//         </button>
//       </div>

//       {/* Category Filters */}
//       {availableCategories.length > 0 && (
//         <div className={styles["jar-categories-container"]}>
//           {availableCategories.slice(0, showAllCategories ? availableCategories.length : 5).map((category) => (
//             <button
//               key={category}
//               className={`${styles["category-button"]} ${selectedCategory === category ? styles["active"] : ""}`}
//               onClick={() => setSelectedCategory(selectedCategory === category ? null : category)}
//             >
//               {category}
//             </button>
//           ))}

//           {/* See More Button */}
//           {availableCategories.length > 5 && (
//             <a className={styles["jar-seemore"]} onClick={() => setShowAllCategories(!showAllCategories)}>
//               {showAllCategories ? "See Less" : "See More"}
//             </a>
//           )}
//         </div>
//       )}

//       {/* Job Listings */}
//       <JobAccordion jobinfo={filteredJobs} />
//     </div>
//   );
// };

// export default OpeningsContent;




import React, { useState, useEffect } from "react";
import styles from "./tabcontent.module.scss";
import JobAccordion from "../../OpeningAccordion";
import { JobOpening } from "@/type/career";

interface OpeningsContentProps {
  heading: string;
  jobinfo: JobOpening[];
  availableCategories: string[];
}

const OpeningsContent: React.FC<OpeningsContentProps> = ({ jobinfo, availableCategories }) => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [filteredJobs, setFilteredJobs] = useState<JobOpening[]>(jobinfo);

  useEffect(() => {
    setFilteredJobs(jobinfo);
  }, [jobinfo]);

  useEffect(() => {
    let updatedJobs = jobinfo;

    if (selectedCategory) {
      updatedJobs = updatedJobs.filter((job) =>
        [job.category, job.jobType, job.joblevel, job.location]
          .some((field) => field?.toLowerCase() === selectedCategory.toLowerCase())
      );
    }

    if (searchQuery.trim() !== "") {
      updatedJobs = updatedJobs.filter(
        (job) =>
          job.job_title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          job.category?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          job.jobType?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          job.joblevel?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          job.location?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredJobs(updatedJobs);
  }, [searchQuery, selectedCategory, jobinfo]);

  return (
    <div className={styles["jar-tabresults-wraper"]}>
      <div className={styles["jar-search-group"]}>
        <div className={`${styles["search-container"]} ${isFocused ? styles["expanded"] : ""} fs-16`}>
          <input
            type="text"
            className={styles["search-bar"]}
            placeholder="Search jobs or using tags"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
          />
          {searchQuery && (
            <button className={styles["clear-button"]}  onClick={(e) => {
              e.stopPropagation();
              setSearchQuery("");
            }}
            >✖</button>
          )}
        </div>
        <button className={`${styles["search-button"]} btnView jar-btn-lg`} onClick={() => setSearchQuery(searchQuery.trim())}>
          Find Jobs
        </button>
      </div>

      {/* Display job categories */}
      {availableCategories.length > 0 && (
        <div className={styles["jar-categories-container"]}>
          {availableCategories.slice(0, showAllCategories ? availableCategories.length : 5).map((category) => (
            <button
              key={category}
              className={`${styles["category-button"]} ${selectedCategory === category ? styles["active"] : ""}`}
              onClick={() => setSelectedCategory(selectedCategory === category ? null : category)}
            >
              {category}
            </button>
          ))}
          {availableCategories.length > 5 && (
            <a className={styles["jar-seemore"]} onClick={() => setShowAllCategories(!showAllCategories)}>
              {showAllCategories ? "See Less" : "See More"}
            </a>
          )}
        </div>
      )}

      <JobAccordion jobinfo={filteredJobs} />
    </div>
  );
};

export default OpeningsContent;


