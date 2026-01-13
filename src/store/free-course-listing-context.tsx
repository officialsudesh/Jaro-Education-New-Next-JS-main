// store/free-course-listing-context.tsx

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

import {
  Filters,
  FilteredResponseProps,
  UseAllCoursesUniversityFilterReturn,
} from "@/type/freecourselisting";
import { useRouter } from "next/router";

const FreeFiltersContext = createContext<
  UseAllCoursesUniversityFilterReturn | undefined
>(undefined);

type ProviderProps = {
  children: ReactNode;
  initialFilters: Filters;
  initialData: FilteredResponseProps;
};

export const FreeCourseListingProvider = ({
  children,
  initialFilters,
  initialData,
}: ProviderProps) => {
  const [filters, setFilters] = useState<Filters>(initialFilters);
  const [filteredData, setFilteredData] =
    useState<FilteredResponseProps>(initialData);
  const [loading, setLoading] = useState<boolean>(false);
  const router = useRouter();
  const fetchFilteredData = async (updatedFilters: Filters) => {
    setLoading(true);
    try {
      const response = await fetch(
        // `${process.env.NEXT_PUBLIC_BASE_API_URL}free-courses`,
        "/api/free-courses",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updatedFilters),
        }
      );

      if (!response.ok) throw new Error("Failed to fetch filtered data");

      const data = await response.json();
      setFilteredData(data);
    } catch (err) {
      console.error("Error fetching data:", err);
      return null
      // router.push("/error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFilteredData(filters);
  }, [filters]);

  return (
    <FreeFiltersContext.Provider
      value={{ filters, setFilters, filteredData, loading }}
    >
      {children}
    </FreeFiltersContext.Provider>
  );
};

export const useFreeCourseContext = () => {
  const context = useContext(FreeFiltersContext);
  if (!context) {
    throw new Error(
      "useFreeCourseContext must be used within FreeCourseListingProvider"
    );
  }
  return context;
};
