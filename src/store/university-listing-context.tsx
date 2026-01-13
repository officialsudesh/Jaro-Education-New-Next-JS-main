// https://terra-cms.irepo.in/Jaro-Education-CMS/wp-json/api/university-filter
import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

import {
  universityListingFilters,
  universityListingdataProps,
  useUniversityListFilterprops,
} from "@/type/universitylisting";
import { useRouter } from "next/router";
const UniversityListFilter = createContext<
  useUniversityListFilterprops | undefined
>(undefined);

export const UniversityListFilterProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [ulFilter, setulFilters] = useState<universityListingFilters>({
    specialization: [],
    university: [],
  });

  const [ulFilteredData, setulFilterData] =
    useState<universityListingdataProps>({} as universityListingdataProps);
  const [ulloading, setulLoading] = useState<boolean>(false);
  const router = useRouter(); 
  const fetchFilteredData = async (
    updatedFilters: universityListingFilters
  ) => {
    setulLoading(true);
    try {
      const response = await fetch(
        // `${process.env.NEXT_PUBLIC_BASE_API_URL}university-filter`,
        `/api/university-filter`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updatedFilters),
        }
      );

      if (!response.ok) throw new Error("Failed to fetch");

      const data = await response.json();
      setulFilterData(data);
    } catch (err) {
      console.error("Error fetching data:", err);
      return null
      // router.push("/error");
    } finally {
      setulLoading(false);
    }
  };

  useEffect(() => {
    fetchFilteredData(ulFilter);
  }, [ulFilter]);

  return (
    <UniversityListFilter.Provider
      value={{ ulFilter, setulFilters, ulFilteredData, ulloading }}
    >
      {children}
    </UniversityListFilter.Provider>
  );
};

export const useUniversityListingFilter = () => {
  const context = useContext(UniversityListFilter);
  if (!context) {
    throw new Error("ulFilter courses errors");
  }
  return context;
};
