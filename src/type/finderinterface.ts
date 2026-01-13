import { confusedProps } from "./courseDetails";

export interface FinderStepFormProps{
    data: {
        featured_image: string;
        findcourses: Findercourse[];
            catselected: string;

        tabname: {
            tabs_category: tabsArr[];
            
        }
        courses: TrendingCoursesProps;
        
    }
}

export interface Findercourse{
    slug: string ;
    catselected: string;
    tabname: string;
    question: string;
    content: string;
    tips: string;
    featured_image: string;
    post_slug: string;
    answer: {
        answer_value: answerArr[];
    }
}

export interface tabsArr{
    name: string
    
}

export interface answerArr{
  slug: string;
    name:string
}

export interface TrendingCoursesProps {
  course_heading: string;
  short_description: string;
  courses: coursesData[];
}

export interface coursesData {
  courses_duration_text: string;
  slug: string;
  featured_image: string;
  admission_close_cat: string;
  post_title: string;
  content: string;
  duration_years: string;
  application_text: string;
  start_date: string;
  end_date: string;
}






// ************************************** finder interface 

// Interface for the filter options

export interface findSolutionprops {
  heading: string;
  description: string;
  first_card: {
    find_what_section_rep_text: string;
    find_what_section_cta: string;
    find_what_cta_label: string;
    find_description: string;
    find_image: { url: string };
  };
  other_cards: other_cards[];
}

export interface other_cards {
  find_what_section_rep_text: string;
  find_description: string;
  find_what_section_cta: string;
  find_what_cta_label: string;
  find_image: { url: string };
}

export interface TrendingCoursesProps {
  course_heading: string;
  short_description: string;
  courses: coursesData[];
}

export interface coursesData {
  courses_duration_text: string;
  slug: string;
  featured_image: string;
  admission_close_cat: string;
  post_title: string;
  content: string;
  duration_years: string;
  application_text: string;
  start_date: string;
  end_date: string;
}

interface Filters {
  skills: string[],
  program: string[],
  placement: string[],
  certification: string[]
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
    courses_heading: string;
    short_description: string;
    message: string;
    bannerdata: heroSecDataprops;
    findwhat_section: findSolutionprops;
    courses: CourseData[];
    still_confused: confusedProps;
    trending_course: TrendingCoursesProps;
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
