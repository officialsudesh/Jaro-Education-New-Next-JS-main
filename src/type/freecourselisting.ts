import { FAQProps } from "./courseDetails";
import { findSolutionprops } from "./interface";
import { bannerProps } from "./universitylisting";

// Interface for the filter options
interface Filters {
  specialization: string[];
  university: string[];
  programType: string[];
  duration: string[];
  admission: string[];
  skills: string[];
  sortOrder: string[];
  paged: string[];
}

// Interface for the response data structure
interface CourseData {
  id: string;
  name: string;
  featured_image: { url: string };
  admission_close_cat: string;
  post_title: string;
  content: string;
  duration_years: string;
  specialization_category: string;
  start_date: string;
  end_date: string;
  wait_cta_link_text: string;
  wait_cta_url: string;
  date_published: string;
  slug: string;
}

// Interface for API response structure
interface FilteredResponseProps {
  data: {
    filtercards: { heading: string; shortdescription: string };
    bannerdata: bannerProps;
    courses: CourseData[];
    faq: FAQProps;
    team: {
      heading: string;
      cards: wallcardsArr[];
    };
    findwhat_section: findSolutionprops;
    pagination: {
      total: number;
      total_pages: number;
      current_post_count: number;
    };
    filter_list: {
      specialization: string;
      specialization_cat: string[];
      university: string;
      university_cat: string[];
      program_type: string;
      Program_cat: string[];
      duration: string;
      duration_cat: string[];
      admission: string;
      admission_cat: string[];
      skills: string;
      skill_cat: string[];
    };
  };
}

export interface wallcardsArr {
  image: string;
  name: string;
  content: string;
  designation: string;
  rating: string;
}

// Interface for the hook's return type
interface UseAllCoursesUniversityFilterReturn {
  filters: Filters;
  setFilters: React.Dispatch<React.SetStateAction<Filters>>;
  filteredData: FilteredResponseProps;
  loading: boolean;
}

export type {
  Filters,
  CourseData,
  FilteredResponseProps,
  UseAllCoursesUniversityFilterReturn,
};

// assis form
export interface assisformProps {
  heading: string;
  short_description: string;
  email: string;
  contact: string;
  address: string;
  timing: string;
  image: string;
  checkboxone: string;
  checkboxtwo: string;
  checkboxthree: string;
}

export interface heroSecDataprops {
  bannerimage: string;
  counter_list: counterlist[];
  popular_list: p_search[];
  category_list: {
    specialization_cat: string[];
    university_cat: string[];
  };
}
// search compo props
export interface SearchDDCompoProps {
  closePopup: () => void;
  unviersities: string[];
  courses: string[];
}
export interface customSearchProps {
  placetext: string;
  options: string[];
  selectedValue: string;
  onSelect: (value: string) => void;
}
export interface counterlist {
  countprefix: number;
  countsufix: string;
  counts: number;
  countstext: string;
  heading: string;
  subheading: string;
}
export interface p_search {
  popular_search_page_name: string;
  popular_search_link: string;
}
