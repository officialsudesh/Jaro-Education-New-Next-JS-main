export interface contactUsProps {
  data: {
    faq: any;
    seo: {
      title: string;
      seo: {
        seo_title: string;
        seo_description: string;
        seo_schema: string;
      };
    };
    contactus_form: {
      city_options: optionsProps[];
      preffdomain_options: optionsProps[];
      careertran_options: optionsProps[];
      workexp_options: optionsProps[];
      checkboxes_data: checkboxProps[];
    };
    trending_course: TrendingCoursesProps;
    contactbanner: bannerProps;
    map_section: mapsProps;
    testimonial_section: learnersProps;
    maximize_section: maximizeProps;
  };
}
export interface optionsProps {
  value: string;
  label: string;
}
export interface checkboxProps {
  title: string;
}
// maximizeProps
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
// banner
export interface bannerProps {
  banner_heading: string;
  banner_short_description: string;
  explore_tab: string;
  lets_talk: string;
  country: string;
  address: string;
  contact_no: string;
  timings: string;
  form_baground_image: string;
  video_file: string;
  video_link: string;
  faq_tab: string;
  faq_url: string;
  explore_cta_url: string;
  explore_cta_link_text: string;
}
// treding courses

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
// maps section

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
// satisfied
export interface learnersProps {
  scrolltitle: string;
  heading: string;
  testimonial_posts: videoImages[];
}
export interface videoImages {
  post_title: string;
  featured_image: string;
  sub_description: string;
  content: string;
  video_link: string;
}
