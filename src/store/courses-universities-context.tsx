import {createContext, useContext, useEffect, useState, ReactNode} from "react";

import {
  Filters,
  FilteredResponseProps,
  UseAllCoursesUniversityFilterReturn,
} from "@/type/allcourses";
import {useRouter} from "next/router";
const FiltersContext = createContext<
  UseAllCoursesUniversityFilterReturn | undefined
>(undefined);

export const CourseUniversityProvider = ({children}: {children: ReactNode}) => {
  const [filters, setFilters] = useState<Filters>({
    specialization: [],
    university: [],
    programType: [],
    duration: [],
    admission: [],
    skills: [],
    sortOrder: ["Newest"],
    paged: ["1"],
    posttype: ["courses"],
  });

  const [filteredData, setFilteredData] = useState<FilteredResponseProps>(
    {} as FilteredResponseProps
  );
  const [loading, setLoading] = useState<boolean>(false);
  const router = useRouter();
  const fetchFilteredData = async (updatedFilters: Filters) => {
    setLoading(true);
    try {
      const response = await fetch(
        // `${process.env.NEXT_PUBLIC_BASE_API_URL}filter`,
        `/api/filter`,
        {
          method: "POST",
          headers: {"Content-Type": "application/json"},
          body: JSON.stringify(updatedFilters),
        }
      );

      if (!response.ok) throw new Error("Failed to fetch");

      const data = await response.json();
      setFilteredData(data);
    } catch (err) {
      console.error("Error fetching data:", err);
      return null;
      // router.push("/error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // const filterPages = ["/", "/all-courses-universities"];
    fetchFilteredData(filters);
    // if (filterPages.includes(router.pathname)) {
    //   fetchFilteredData(filters);
    // }
  }, [filters]);

  return (
    <FiltersContext.Provider
      value={{filters, setFilters, filteredData, loading}}>
      {children}
    </FiltersContext.Provider>
  );
};

export const useCoursesUniversity = () => {
  const context = useContext(FiltersContext);
  if (!context) {
    throw new Error("filters courses errors");
  }
  return context;
};
