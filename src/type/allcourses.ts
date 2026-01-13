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
  posttype: string[];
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
  newsicon: string;
  enrolled_count: string;
  reading_time: string;
  level_type: string;
  read_time: string;
  bootcamp_start: string;
  managementtag: string;
  bootcamp_timing: string;
  posttype: string;
}

// Interface for API response structure
interface FilteredResponseProps {
  data: {
    seo: {
      title: string;
      seo: {
        seo_title: string;
        seo_description: string;
      };
    };
    bannerdata: heroSecDataprops;
    need_assistace: assisformProps;
    skills: upskillsProps;
    courses: CourseData[];
    bootcamp: CourseData[];
    news: CourseData[];
    post: CourseData[];
    free_courses: CourseData[];
    pagination: {
      total: number;
      total_pages: number;
      current_post_count: number;
    };
    tabnamesarray: tabsArr[];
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
// inteface for tabs name
export interface tabsArr {
  tabname: string;
  slug: string;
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
  timing: string;
  image: string;
  cards: needCardArr[];
  checkboxs_data: checkboxeArr[];
  city_dropdown: cityArr[];
}

export interface needCardArr {
  needassistace_image: string;
  needassistace_heading: string;
  needassistace_content: string;
  needassistace_links: string;
}
export interface checkboxeArr {
  title: string;
}
export interface cityArr {
  value: string;
  label: string;
}

export interface upskillsProps {
  list: tabsList[];
  short_description: string;
  heading: string;
}
export interface tabsList {
  skill_description: string;
  skille_title: string;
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
