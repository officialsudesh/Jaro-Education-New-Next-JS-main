import {AwardsRecognitionsProps} from "./interface";

// Banner
export interface BannerProps {
  heading: string;
  cta_link_text: string;
  cta_url: string;
  top_left_img: string;
  top_right_img: string;
  mid_video_img: string;
  mid_video_link?: string;
  mid_video_file?: string;
  botm_img_one?: string;
  botm_img_two?: string;
  botm_img_three?: string;
  botm_img_four?: string;
}

// Banner end
export interface Career {
  id?: number;
  title: string;
  slug: string;
  description?: string;
  location: string;
  type: string;
  postedDate?: string;
}

// why choose jaro
export interface Card {
  id: number;
  titles: string;
  sub_tiltes: string;
  image: string;
}

export interface ChooseJaroProps {
  heading: string;
  cards: Card[];
}

// Hiring Process

export interface Steps {
  numbers: number;
  titles: string;
}

export interface StepsProps {
  heading: string;
  subheading: string;
  process: Steps[];
}

// Tabs with accordian

export interface JobOpening {
  category: string;
  // id: number;
  postID: number;
  job_title: string;
  location: string;
  jobType: string;
  positionType: string;
  description: string;
  slug: string;
  joblevel?: string;
  tabtitle: string;
  // applyLink: string;
  // applyText: string;
}

export interface TabContentVProps {
  heading?: string;
  // expheading: string;
}

export interface Opening {
  eventKey: string;
  tabtitle: string;
  heading: string;
  // expheading: string;
  jobs: JobOpening[];
}

export interface MainTabVProps {
  heading_career?: string;
  description_career?: string;
  openings: Opening[];
}

export interface AboutMaximizeProps {
  image: string;
  heading: string;
  subheading: string;
  cta_link_text: string;
  // cta_url: string;
}

export interface LeadGenfromProps {
  contact_info: contactInfoArr[];
  checkboxes: checkBoxArr[];
}

export interface contactInfoArr {
  icon: string;
  label: string;
  content: string;
  ctalink: string;
}
export interface checkBoxArr {
  text: string;
}

// API data

export interface CareersData {
  data: {
    seo: {
      title: string;
      seo: {
        seo_title: string;
        seo_description: string;
        seo_schema: string;
      };
    };
    banner: BannerProps;
    your_career: ChooseJaroProps;
    hiring_process: StepsProps;
    award_section: AwardsRecognitionsProps;
    career_card: AboutMaximizeProps;
    jobs: MainTabVProps;
    jobcontent: MainTabVProps;
    title: string;
    featuredImage: string;
    faq: any;
  };
}
