import { CorporateValueProps } from "./corporateinterface";
import { learnersProps } from "./interface";

export interface ScrollSectionBase {
  scrolltitle?: string;
  // obj[key]:string
}

export interface BannerProps {
  scrolltitle?: string;
  image_university: string;
  form_image: string;
  title?: string;
  logs_title?: string;
  partners_logs?: { logos: string }[];
  syllabus_text?: string;
  syllabus_pdf?: string;
  subtitle?: string;
  logoSrc: string;
  content?: string;
  description: string;
  rating: number;
  watch_video: string;
  watch_video_link: string;
  // syllabus_text: string;
  // syllabus_pdf?: string;
  author_icons?: { icon: string }[];
  enrolled_members_count: string;
  enquiry_contact_detail: string;
  courseformdata: courseDataProps;
}

export interface CourseList {
  heading: string;
  description: string;
}
export interface CourseListProps {
  details: CourseList[];
}
export interface CardPlainProps {
  heading: string;
  content: string;
}
export interface CardProps {
  cards: CardPlainProps[];
}
export interface SectionTitleProps {
  titletext?: string;
  description: string;
}

export interface OverviewProps {
  scrolltitle: string | undefined;
  heading: string;
  description: string;
  data: CardPlainProps[];
  ScrollSectionBase: ScrollSectionBase;
}

// export interface CardProps {
//   cards: CardPlainProps[];
// }

export interface HighlightListProps {
  highlights: string[];
  variant?: "default" | "tick";
  subItems?: { [key: string]: string[] };
}

export interface KeyHighlightsProps {
  scrolltitle?: string;
  heading: string;
  short_description: string;
  description: string;
  image: string;
  // imageAlt?: string;
}

export interface AccordionItem {
  post_title: string;
  content: string;
}

// Define props type
export interface AllCollapseExampleProps {
  items: AccordionItem[];
}

export interface FAQProps {
  heading_faq: string;
  sub_heading_faq: string;
  cards: AccordionItem[];
  scrolltitle?: string | undefined;
}

export interface CertificateProps {
  heading: string;
  description: string;
  certificate: string;
  cta_text: string;
  cta_url: string;
  scrolltitle?: string | undefined;
}

export interface EarnRewardsProps {
  scrolltitle?: string;
  heading: string;
  subheading: string;
  image: string;
  cta_text: string;
  cta_url: string;
}

export interface confusedProps {
  heading_still: string;
  short_still: string;
  image: string;
  cta_url_still: string;
  cta_text_still: string;
  scrolltitle?: string | undefined;
}

interface NumberedItem {
  id?: number;
  count: string;
  heading: string;
}

export interface HighlightsSectionProps {
  heading: string;
  short_description: string;
  image: string;
  pheading: string;
  description?: string;
  circles?: NumberedItem[];
  scrolltitle?: string;
}

export interface FeeStructureProps {
  structure_image: string;
  heading: string;
  list: { listiconimage: string; listtitle: string; sublistitem: string }[];
  feestructure_card: { cardtitle: string; feelist: string }[];
  scrolltitle?: string;
}

// Horizonatral tabs
// export interface TabContentProps {
//   heading: string;
//   subheading: string;
//   highlights: string[];
//   keyPointers: string[];
// }
// interface TabData {
//   eventKey: string;
//   title: string;
//   content?: React.ReactNode;
//   tablayout: TabContentProps;
// }
// export interface TabsComponentProps {
//   tabData: TabData[];
// }

// export interface MaintabProps {
//   heading: string;
//   tabsInfo: TabsComponentProps;
// }

export interface FacultyPoint {
  title: string;
}

export interface TabContentProps {
  heading: string;
  subheading: string;
  faculty_points: FacultyPoint[];
  keyPointers: string;
  pointstitle?: string;
}

export interface TabData {
  semnavlist: string;
  heading: string;
  subheading: string;
  faculty_points: FacultyPoint[];
  pointstitle: string;
  points: string;
}

export interface TabsComponentProps {
  tabData: TabData[];
  pointstitle?: string;
}

export interface MaintabProps {
  heading: string;
  semesterstabscontent: TabData[];
  scrolltitle?: string;
}

export interface IndustryItemProps {
  name?: string;
  number?: string;
  numsuffix?: string;
}

export interface ExperienceItemProps {
  workexp: string;
  expnumber: string;
  expsuffix: string;
  empimage: string;
}

export interface TabContentVProps {
  heading: string;
  expheading: string;
  industry: IndustryItemProps[];
  experience: ExperienceItemProps[];
}

export interface TabDataV {
  eventKey: string;
  tabtitle: string;
  heading: string;
  expheading: string;
  industrycard: IndustryItemProps[];
  experiencecard: ExperienceItemProps[];
}

export interface TabsComponentProps {
  tabData: TabData[];
}

export interface MainTabVProps {
  heading: string;
  expcontent: TabDataV[];
  scrolltitle?: string;
}

// Faculty props
export interface FacultyMember {
  post_title: string;
  content: string;
  featured_image: string;
  designation: string;
}

export interface FacultySliderProps {
  posts: FacultyMember[];
  heading: string;
  scrolltitle?: string;
}

export interface cardInterface {
  // tabstaxonomy: string;
  admissionStatus: string;
  programmName: string;
  unviercityName: string;
  courses_duration_text: string;
  duration_years: number | string;
  application_text: string;
  endDate: string;
  startDate: string;
  ctaName?:string,
  ctaLink: string;
  featureImg: string;
}

export interface MoreCourserProps {
  coursescard: cardInterface[];
  heading: string;
  cta_text: string;
  cta_url: string;
}

export interface CounterDataItem {
  nums_counts: number | string;
  number_sufix?: string;
  countdescription: string;
}

export interface CounterDataProps {
  heading: string;
  growthData: CounterDataItem[];
  listheading: string;
  list?: { listitem: string }[];
  highlights: string[];
  scrolltitle?: string;
}

export interface Slide {
  image: string;
  heading: string;
  content: string;
}

export interface WhyJaroProps {
  scrolltitle?: string;

  heading: string;
  logo: Slide[];
}
export interface courseDataProps {
  form_image: string;
  city_options: cityformArr[];
  workexp_options: workexp[];
  checkboxes_data: checkedArr[];
}
export interface cityformArr {
  value: string;
  label: string;
}
export interface workexp {
  value: string;
  label: string;
}
export interface checkedArr {
  title: string;
}

export interface CourseDetailsData {
  data: {
    content: string;
    title: string;
    banner: BannerProps;
    courseformdata: courseDataProps;
    coursedetails: CourseListProps;
    overview: OverviewProps;
    keyheighlights: KeyHighlightsProps;
    composition: MainTabVProps;
    semesterstabs: MaintabProps;
    admission_leftimage: HighlightsSectionProps;
    processcircles: HighlightsSectionProps;
    jarochoose: WhyJaroProps;
    feestructure: FeeStructureProps;
    jobopportunity: CounterDataProps;
    confused: confusedProps;
    referandearn: EarnRewardsProps;
    facultys: FacultySliderProps;
    certificate: CertificateProps;
    empsvaladds: CorporateValueProps;
    faq: FAQProps;
    testimonial_section: learnersProps;
  };
}
