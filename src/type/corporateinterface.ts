export interface corporateProps {
  data: {
    seo: {
      title: string;
      seo: {
        seo_title: string;
        seo_description: string;
        seo_schema: string;
      };
    };
    banner: CorporateBannerProps;
    articles_section: BrandsArticleProps;
    corporate_counters: CorporateCounterProps;
    education_cards: MakingHeadlinesProps;
    offerings: OfferingsProps;
    industry: CorporateIndustryProps;
    empsvaladds: CorporateValueProps;
    video: boostCareerProps;
    trending_course: TrendingCoursesProps;
    award_section: AwardsRecognitionsProps;
    free_courses: fressCoursesProps;
    testimonial_section: learnersProps;
    jaro_clients: ValueSwiperProps;
    services: OurServicesProps;
    gallery: CorporateGalleryProps;
    faq: any;
    corporate_form: {
      title: string;
      bg_image: string;
      dropdown_data: {
        country_options: options[];
        city_options: options[];
        program_options: options[];
      };
      checkboxes_data: checkboxes[];
    };
  };
}

export interface checkboxes {
  title: string;
}
export interface options {
  label: string;
  value: string;
}
export interface CorporateBannerProps {
  heading: string;
  subheading: string;
  videoimage: string;
  videoicon: string;
  videolink: string;
  ctatext: string;
  ctalink: string;
  partnerheading: string;
  partners_logs: bannerLogos[];
  corporate_form: corporate_formData;
}

export interface corporate_formData {
  title: string;
  bg_image: string;
  dropdown_data: {
    country_options: options[];
    city_options: options[];
    program_options: options[];
  };
  checkboxes_data: checkboxes[];
}
export interface bannerLogos {
  partners_images_logos: string;
}
export interface MakingHeadlinesProps {
  heading: string;
  jaro_educations_cards: jaraCardPost[];
}

export interface jaraCardPost {
  cards_logs: string;
  cards_desc: string;
  cards_date: string;
  cards_links: string;
}

export interface BrandsArticleProps {
  articles: articlePost[];
}

export interface articlePost {
  desc: string;
  ctatext: string;
  ctaurl: string;
}

export interface OfferingsProps {
  heading: string;
  subheading: string;
  offering_cards: offeringCards[];
}

export interface offeringCards {
  cards_icons: string;
  cards_titles: string;
}

export interface CorporateCounterProps {
  counters: counterData[];
}
export interface counterData {
  nums_counts: number;
  counts_title: string;
  number_sufix: string;
}
export interface CorporateIndustryProps {
  heading: string;
  subheading: string;
  sectors_heading: string;
  industry_tabs: industryData[];
}
export interface industryData {
  sectors_names: string;
  sectorsimgs: string;
}

export interface CorporateValueProps {
  scrolltitle?: string;
  heading: string;
  subheading: string;
  emps_vals_add: valueData[];
  jaro_clients_logs: companyLogos[];
}
export interface valueData {
  emp_pers: number;
  emp_titles: string;
  num_suffix: string;
}
export interface CompanyLogos {
  jaro_clits_logs: string;
}

export interface boostCareerProps {
  boost_your_image: string;
  career_cta: string;
  cta_lable: string;
  career_description: string;
  heading: string;
  video_file: {url: string};
  video_url: string;
}
// trending courses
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

export interface fressCoursesProps {
  courses_heading: string;
  courses: coursesArr[];
}
export interface coursesArr {
  post_title: string;
  course_cat: string;
  course_duration: string;
  wait_cta_link_text: string;
  wait_cta_url: string;
  featured_image: string;
  degree_text: string;
}

export interface learnersProps {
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
export interface ValueSwiperProps {
  heading: string;
  jaro_clients_logs: companyLogos[];
}
export interface companyLogos {
  jaro_clits_logs: string;
}
export interface OurServicesProps {
  heading: string;
  subheading: string;
  tabs: tabsData[];
}

export interface tabsData {
  tabs_tags: string;
  tabstitles: string;
  content: contentData[];
}
export interface contentData {
  content_num: number;
  content_titles: string;
  content_description: string;
  content_images: string;
  content_pers: number;
  percentages_suffix: string;
  content_pers_titles: string;
}

export interface CorporateGalleryProps {
  image_one: string;
  image_two: string;
  image_three: string;
  image_four: string;
  image_five: string;
  image_six: string;
  image_seven: string;
  image_eight: string;
  image_nine: string;
  image_ten: string;
}
