import {CorporateValueProps} from "./corporateinterface";
import {EarnRewardsProps} from "./courseDetails";
import {learnersProps} from "./interface";

export interface HeroContentProps {
  headingabout: string;
  description: string;
}

export interface BannerVideoProps {
  heading: string;
  description: string;
  explore_text: string;
  video_link?: string;
  explore_url: string;
  faq_cta: string;
  faq_cta_url: string;
}

export interface DownloadappProps {
  heading_play: string;
  description_play: string;
  play_store_link: string;
  apple_store_link: string;
  baground_video: string;
}

// Slider

export interface SlideProps {
  heading: string;
  shortdescription: string;
}
export interface TagProps {
  tag: string;
}

export interface SliderData {
  cards: SlideProps[];
  tags: TagProps[];
}
// Events

export interface Event {
  continueread: string;
  continueread_url: string;
  title: string;
  continue_reading?: string;
  date?: string;
  featured_image: string;
}

export interface EventsCardProps {
  heading: string;
  eventlist: Event[];
}

interface FilterList {
  location_cat: string[];
  department_cat: string[];
  experiancecat_cats: string[];
}

export interface Job {
  title: string;
  slug: string;
  tag: string;
  days?: string;
  logo: string;
  department: string | string[];
  salary: string;
  location: string;
  experience: string;
}

export interface PlacementsProps {
  filter_list: FilterList;
  job_listing: Job[];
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
export interface JaroConnectHeaderProps {
  jaroconnect_header_log: string;
  jaroconnect_header_cta_text: string;
  jaroconnect_header_cta_url: string;
}

export interface JaroConnectData {
  data: {
    seo: {
      title: string;
      seo: {
        seo_title: string;
        seo_description: string;
        seo_schema: string;
      };
    };
    banner: BannerVideoProps;
    about: HeroContentProps;
    slider: SliderData;
    playstore: DownloadappProps;
    event: EventsCardProps;
    empsvaladds: CorporateValueProps;
    testimonial_section: learnersProps;
    filter_list: FilterList;
    job_listing: Job[];
    referandearn: EarnRewardsProps;
    form_content: NeedAssistanceFormProps;
    jaroconnect_header: JaroConnectHeaderProps;
    faq: any;
  };
}
