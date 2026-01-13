import { BannerProps, CounterDataProps, CourseListProps, FacultySliderProps, FAQProps, KeyHighlightsProps } from "./courseDetails";

export interface valueData{
  emp_pers: number;
  emp_titles: string;
  num_suffix:string;
}

export interface BenifitsProps{
  heading: string;
  emps_vals_add : valueData[];
}

interface NumberedItem {
  id?: number;
  count: string;
  heading: string;
}
export interface AdmissionEditor {
  heading: string;
  description?: string;
  scrolltitle?: string;
}
export interface AdmissionSectionProps {
    heading: string;
    short_description: string;
    pheading: string;
    description?: string; 
    circles?: NumberedItem[]; 
    editordata: AdmissionEditor;
    scrolltitle?: string;
    
}
export interface AboutProps {
  heading: string;
  description: string;  
  video_link?: string;
  image: string;     
  scrolltitle?: string;
}
export interface jaroEduactionProps { 
  heading: string;
  subheading: string; 
  image: string;     
  cta_text: string;
  cta_url: string;
}

// Notable alumins
interface cardProps {
  name: string;
  image: string;
  designation: string;
  description: string;
  facebook: string;
  linkedin: string;
  twitter: string;
}
export interface AluminusProps {
  heading: string;
  cards: cardProps[];
  scrolltitle?: string;
}

// Finacial Aid

interface FinacialCard {
  heading: string;
  description: string;
  cta_text: string;
  cta_url: string;
}
export interface FinacialProps {
    heading: string;
    cards: FinacialCard[];
    scrolltitle?: string;
}


export interface cardInterface {
  admission_close_cat: string;
  content: string;
  post_title: string;
  courses_duration_text: string;
  duration_years: number | string;
  application_text: string;
  end_date: string;
  start_date: string;
  // ctaName:string,
  ctaLink: string;
  featured_image: string;
}

export interface MoreCourserProps {
  coursescard: cardInterface[];
  heading: string;
  subheading?: string;
  cta_link_text?: string;
  cta_url?: string;
  scrolltitle?: string;
}

export interface UniverseDetailsData {
    data: {
      catname: string | undefined;
      category_description: string;
      category_image: string;
      banner: BannerProps;
      coursedetails: CourseListProps;
      empsvaladds: BenifitsProps;
      keyheighlights: KeyHighlightsProps;
      about_layout : AboutProps;
      admission: AdmissionSectionProps;
      admission_editor: AdmissionSectionProps;
      processcircles: AdmissionSectionProps;
      financial: FinacialProps;
      notablealuminus: AluminusProps;
      jobopportunity : CounterDataProps;
      facultys: FacultySliderProps;
      careerwithjaro: jaroEduactionProps;
      faq : FAQProps;
      universitys: MoreCourserProps;
    }
  }