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
} from "@/type/finderinterface";
import { useRouter } from "next/router";
const UFFIlterContext = createContext<
  UseAllCoursesUniversityFilterReturn | undefined
>(undefined);

export const UFFIlterContextProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [filters, setFilters] = useState<Filters>({
    skills: [],
    program: [],
    placement: [],
    certification: [],
  });

  const [filteredData, setFilteredData] = useState<FilteredResponseProps>(
    {} as FilteredResponseProps
  );
  const [loading, setLoading] = useState<boolean>(false);
  const router = useRouter();
  const fetchFilteredData = async (updatedFilters: Filters) => {
    setLoading(true);
    try {
          // const url = new URL("university-finder-courses", process.env.NEXT_PUBLIC_BASE_API_URL);

      const response = await fetch(
        "/api/university-finder-courses",
        // `${process.env.NEXT_PUBLIC_BASE_API_URL}university-finder-courses`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updatedFilters),
        } 
      );

      if (!response.ok) throw new Error("Failed to fetch");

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
    <UFFIlterContext.Provider
      value={{ filters, setFilters, filteredData, loading }}
    >
      {children}
    </UFFIlterContext.Provider>
  );
};

export const useUFContext = () => {
  const context = useContext(UFFIlterContext);
  if (!context) {
    throw new Error("filters courses errors");
  }
  return context;
};
