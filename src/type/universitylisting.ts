import {coursesData, learnersProps} from "./contactusinterface";

export interface UniversityListingProps {
  data: {
    banner: bannerProps;
    academeic_section: AcademeicSectionProps;
    findunivercity: findUniversityProps;
    boost_career: boostCareerProps;
    testimonial_section: learnersProps;
    formsection: formItemProps;
    still: confusedProps;
    admission: admissionsProps;
    faq: FAQProps;
    seo: {
      title: string;
      seo: {
        seo_title: string;
        seo_description: string;
        seo_schema: string;
      };
    };
  };
}

export interface admissionsProps {
  heading: string;
  short_description: string;
  cards: stepsProps[];
}

export interface stepsProps {
  heading: string;
  count: string;
  // name: string;
  // description: string;
}
export interface confusedProps {
  heading_still: string;
  short_still: string;
  image: string;
  cta_url_still: string;
  cta_text_still: string;
}

export interface formItemProps {
  phone_no: string;
  timing_from: string;
  heading: string;
  countryName: string;
  address: string;
  city_options: optionsProps[];
  preffdomain_options: optionsProps[];
  workexp_options: optionsProps[];
  careertran_options: optionsProps[];
  checkboxes_data: checkProps[];
}

export interface checkProps {
  title: string;
}
export interface optionsProps {
  label: string;
  value: string;
}
export interface boostCareerProps {
  heading: string;
  video_url: string;
  boost_your_image: string;
  career_description: string;
  career_cta: string;
  cta_lable: string;
}
export interface SearchDDCompoProps {
  closePopup: () => void;
  unviersities: lsArr[];
  courses: lsArr[];
}
export interface customSearchProps {
  placetext: string;
  options: lsArr[];
  selectedValue: string;
  onSelect: (value: string) => void;
}
export interface lsArr {
  name: string;
  slug: string;
}
export interface findUniversityProps {
  heading: string;
  short_description: string;
  specialization_cat: listsArr[];
  university_cat: listsArr[];
  universities: allUniversityArr[];
}
export interface allUniversityArr {
  courses: coursesData[];
  catname: string;
}
export interface listsArr {
  name: string;
  slug: string;
}
// academic section props
export interface AcademeicSectionProps {
  heading: string;
  partners: logos_list[];
}
export interface logos_list {
  url: string;
  sizes: {
    height: number;
    width: number;
  };
}
export interface bannerProps {
  title: string;
  shortdescription: string;
  cta_text: string;
  cta_url: string;
  contact_text: string;
  contact_url: string;
  image: string;
}

export interface FAQProps {
  heading_faq: string;
  sub_heading_faq: string;
  cards: AccordionItem[];
}
export interface AccordionItem {
  post_title: string;
  content: string;
}

//****************** university listing page filter props all ******************

// Interface for the filter options
interface universityListingFilters {
  specialization: string[];
  university: string[];
}

// Interface for the response data structure
interface CourseData {
  id: string;
  name: string;
  featured_image: {url: string};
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
interface universityListingdataProps {
  data: {
    universities: unversitiesFilterProps[];
  };
}
export interface unversitiesFilterProps {
  about_feature: string;
  slug: string;
  catname: string;
  category_image: string;
  key_features_heading: string;
  subText: keyFeturesArr[];
  courses: CourseData[];
}
export interface keyFeturesArr {
  key_image: string;
  description_key: string;
}
// Interface for the hook's return type
interface useUniversityListFilterprops {
  ulFilter: universityListingFilters;
  setulFilters: React.Dispatch<React.SetStateAction<universityListingFilters>>;
  ulFilteredData: universityListingdataProps;
  ulloading: boolean;
}

export type {
  universityListingFilters,
  CourseData,
  universityListingdataProps,
  useUniversityListFilterprops,
};
