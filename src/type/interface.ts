export interface sectionTitle {
  titletext: string;
}
export interface HomeProps {
  data: null;
  homeData: {
    data: {
      seo: {
        title: string;
        seo: {
          seo_title: string;
          seo_description: string;
          seo_schema: string;
          yoast_head_json: any;
        };
      };
      bannerdata: heroSecDataprops;
      academeic_section: AcademeicSectionProps;
      boost_career: boostCareerProps;
      findwhat_section: findSolutionprops;
      testimonial_section: learnersProps;
      map_section: mapsProps;
      founder_section: foundersProps;
      news_section: LatestNewsProps;
      award_section: AwardsRecognitionsProps;
      trending_course: TrendingCoursesProps;
      free_courses: fressCoursesProps;
      maximize_section: maximizeProps;
      form_content: NeedAssistanceFormProps;
      waitlist: JoinWaitListProps;
      faq: any;
    };
  };
}

// maximies props
export interface maximizeProps {
  maximize_heading: string;
  short_description: string;
  list: lists[];
}
export interface lists {
  heading: string;
  description: string;
  cta_text: string;
  cta_link: string;
}
// fressCoursesProps
export interface fressCoursesProps {
  courses_heading: string;
  courses: coursesArr[];
}
export interface coursesArr {
  post_title: string;
  featured_image: string;
  date_published: string;
  course_duration: string;
  type_of_course: string;
  course_cat: string;
  cta_text: string;
  cta_url: string;
}
export interface mapsProps {
  heading: string;
  cta_text: string;
  cta_url: string;
  description: string;
  location_post: locaitons[];
}
export interface locaitons {
  city: string;
  locations: locatings[];
}
export interface locatings {
  title: string;
  address: string;
  teleNum: string;
  timings: string;
  longitude: string;
  latitude: string;
  mapicon: string;
  centers: string[];
}
// Founders section Props
export interface foundersProps {
  heading: string;
  founder_short_description: string;
  cta_url: string;
  left_image: {url: string};
  right_image: {url: string};
  video_link_left: string;
  image: {url: string};
  image_founder: {url: string};
  cta_label: string;
  video_link_right: string;
}

// learners section , satisfied section
export interface learnersProps {
  heading: string;
  testimonial_posts: videoImages[];
  scrolltitle?: string;
}
export interface videoImages {
  post_title: string;
  featured_image: string;
  sub_description: string;
  content: string;
  video_link: string;
}
// boostcareers sections props
export interface boostCareerProps {
  boost_your_image: {url: string};
  career_cta: string;
  cta_lable: string;
  career_description: string;
  heading: string;
  video_file: {url: string};
  video_url: string;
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
// home hero section props
export interface counterlist {
  countprefix: number;
  countsufix: string;
  counts: number;
  countstext: string;
  heading: string;
  subheading: string;
}
export interface p_search {
  popular_search_link: string;
  popular_search_page_name: string;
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

export interface findSolutionprops {
  heading: string;
  description: string;
  first_card: {
    find_what_section_rep_text: string;
    find_what_section_cta: string;
    find_what_cta_label: string;
    find_description: string;
    find_image: {url: string};
  };
  other_cards: other_cards[];
}
export interface other_cards {
  find_what_section_rep_text: string;
  find_description: string;
  find_what_section_cta: string;
  find_what_cta_label: string;
  find_image: {url: string};
}

export interface LatestNewsProps {
  scrolltitle?: string;
  heading: string;
  news_posts: newsData[];
}
export interface newsData {
  post_title: string;
  featured_image: string;
  author_name: string;
  display_date: string;
  content: string;
  read_article: string;
}

export interface AwardsRecognitionsProps {
  awards_heading: string;
  short_description: string;
  award_posts: awardsData[];
}

export interface awardsData {
  post_title: string;
  featured_image: string;
  content: string;
  awards_redirect: string;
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

export interface NeedAssistanceFormProps {
  heading: string;
  description: string;
  timing: string;
  form_data: needOfiiceArr[];
  terms: agreeTermsArr[];
  city_dropdown: cityArr[];
  image_one: string;
  image_two: string;
  image_three: string;
  image_four: string;
  image_five: string;
  image_six: string;
  image_seven: string;
  image_eight: string;
  image_nine: string;
}
export interface needOfiiceArr {
  footer_heading: string;
  form_footer_content: string;
}
export interface agreeTermsArr {
  checkbox_content: string;
}
export interface cityArr {
  value: string;
  label: string;
}
export interface JoinWaitListProps {
  list_heading: string;
  description_wait_list: string;
  logo_image: string;
  checkbox: string;
}

export type PagePropsWithFullUrl<T> = T & {
  fullUrl: string;
};
