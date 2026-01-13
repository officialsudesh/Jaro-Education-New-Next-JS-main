export interface AboutUsProps {
  data: {
    seo: {
      title: string;
      seo: {
        seo_title: string;
        seo_description: string;
        seo_schema: string;
      };
    };
    banner: AboutUsBannerProps;
    aboutdetails: AboutEdutechBannerProps;
    ourstory: OurStoryProps;
    visionandmission: VisionMissionProps;
    founder_section: foundersProps;
    aboutexperience: CarrerCounsellingProps;
    bannercard: AboutMaximizeProps;
    corporate_partners: CorporatePartnersProps;
    academeic_section: AcademeicSectionProps;
    award_section: AwardsRecognitionsProps;
    education_cards: MakingHeadlinesProps;
    map_section: mapsProps;
    need_assistace: assisformProps;
    gallery: CorporateGalleryProps;
    faq?: any;
  };
}

export interface AboutUsBannerProps {
  heading: string;
  image: string;
  videolink: string;
  videofile: string;
}
export interface AboutEdutechBannerProps {
  details: aboutDetailsArr[];
}
export interface aboutDetailsArr {
  type: string;
  title: string;
  suffix: string;
  subtitle: string;
}
export interface OurStoryProps {
  heading: string;
  events: eventsData[];
}
export interface eventsData {
  years: string;
  title: string;
  description: string;
}

export interface VisionMissionProps {
  items: VisionItemsArr[];
}
export interface VisionItemsArr {
  title: string;
  subtitle: string;
}
export interface foundersProps {
  heading: string;
  founder_short_description: string;
  cta_url: string;
  left_image: string;
  right_image: string;
  video_link_left: string;
  image: string;
  image_founder: string;
  cta_label: string;
  video_link_right: string;
}

export interface CarrerCounsellingProps {
  heading: string;
  subheading: string;
  experience_data: experienceData[];
}
export interface experienceData {
  title: string;
  subtitle: string;
  ctalinktext: string;
  ctaurl: string;
  cta_link_text: string;
  cta_url: string;
}

export interface AboutMaximizeProps {
  image: string;
  heading: string;
  ctalinktext: string;
  ctaurl: string;
}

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

export interface CorporatePartnersProps {
  heading: string;
  partners: partnersLogos[];
}
export interface partnersLogos {
  url: string;
  logs: string;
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
}

export interface MakingHeadlinesProps {
  heading: string;
  jaro_educations_cards: jaraCardPost[];
}

export interface jaraCardPost {
  cards_logs: string;
  cards_desc: string;
  cards_date: string;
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
