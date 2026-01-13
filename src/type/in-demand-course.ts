import {learnersProps} from "./contactusinterface";
import {CorporateValueProps} from "./corporateinterface";
import {
  BannerProps,
  CertificateProps,
  confusedProps,
  CounterDataProps,
  EarnRewardsProps,
  FacultySliderProps,
  FAQProps,
  FeeStructureProps,
  HighlightsSectionProps,
  KeyHighlightsProps,
  MaintabProps,
  MainTabVProps,
  OverviewProps,
  WhyJaroProps,
} from "./courseDetails";
import {LatestNewsProps} from "./interface";
import {
  AdmissionSectionProps,
  AluminusProps,
  MoreCourserProps,
} from "./universitydetails";

export interface CourseListProps {
  scrolltitle: string;
  details: CourseList[];
}

export interface CourseList {
  heading: string;
  description: string;
}

export interface PossibleProps {
  scrolltitle?: string;
  points: string;
  heading: string;
}

export interface CriticalProps {
  heading: string;
  scrolltitle?: string;
  tags: tagsArr[];
}

export interface tagsArr {
  title: string;
}

export interface Taxonomyselections {
  bootcamp_cta_url?: string;
  bootcamp_cta_link_text?: string;
  application_text: string;
  courses_duration_text: string;
  title: string;
  content: string;
  duration_years: string;
  start_date: string;
  end_date: string;
  date_published: string;
  slug: string;
  admission_close_cat: string;
  featured_image: string;
}

export interface Tabstaxonomy {
  taxonomys: string;
  taxonomyselections: Taxonomyselections[];
}

export interface MoreCourserPropsTabs {
  //  coursescard?: cardInterface[];
  scrolltitle?: string;
  heading: string;
  cta_text: string;
  cta_url: string;
  viewlinktext: string;
  tabstaxonomy: Tabstaxonomy[];
  viewurl: string;
  duration_years: number | string;
}

export interface Cards {
  title: string;
  points: string;
  cardsnums: string;
}

export interface YourProps {
  heading: string;
  scrolltitle?: string;
  cards: Cards[];
}

export interface Salarys {
  title: string;
  image: string;
  logstitle: string;
  logos: string[];
}

export interface SalaryProps {
  heading: string;
  scrolltitle?: string;
  salarys: Salarys[];
}

export interface Careers {
  title: string;
  subtitle: string;
}

export interface OnlineProps {
  scrolltitle?: string;
  heading: string;
  careers: Careers[];
}

export interface jobskills {
  pills_titles: string;
}

export interface SkillProps {
  heading: string;
  description: string;
  jobskills: jobskills[];
}

export interface FeesStructure {
  banking_cards: string;
  cards_icons: string;
}

export interface FeesstructureeProps {
  heading: string;
  title: string;
  subtitle: string;
  paytitle: string;
  paysubtitle: string;
  belowtitle: string;
  payimage: string;
  feetitle: string;
  feeamount: string;
  fees_structure: FeesStructure[];
}

export interface HighereducationsProps {
  heading: string;
  description: string;
  image: string;
  cta_link_text: string;
  cta_url: string;
}

export interface AboutvideoProps {
  scrolltitle: string;
  heading: string;
  description: string;
  image: string;
  video_link: string;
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

export interface indemProps {
  fullUrl: string;
  conicalUrl: string;
  data: {
    iframe: {content: string};
    content: string;
    canonicalUrl: string;
    title: string | undefined;
    status: string | boolean | number;
    banner: BannerProps;
    courseformdata: courseDataProps;
    coursedetails: CourseListProps;
    overview: OverviewProps;
    keyheighlights: KeyHighlightsProps;
    jarochoose: WhyJaroProps;
    testimonial_section: learnersProps;
    confused: confusedProps;
    news_section: LatestNewsProps;
    carrerpaths: PossibleProps;
    empsvaladds: CorporateValueProps;
    skillstags: CriticalProps;
    universitytabs: MoreCourserPropsTabs;
    universitys: MoreCourserProps;
    pathforprofessional: YourProps;
    salaryprofile: SalaryProps;
    faq: FAQProps;
    semesterstabs: MaintabProps;
    careergrowth: OnlineProps;
    admission_leftimage: HighlightsSectionProps[];
    competitivejobs: SkillProps;
    processcircles: HighlightsSectionProps;
    certificate: CertificateProps;
    facultys: FacultySliderProps;
    fee_structure: FeesstructureeProps;
    online_courses: HighereducationsProps;
    about_layout: AboutvideoProps;
    feestructure: FeeStructureProps;
    instalmentfeestructure: FeeStructureProps;
    composition: MainTabVProps;
    jobopportunity: CounterDataProps;
    referandearn: EarnRewardsProps;
    admission_editor: AdmissionSectionProps;
    admission: AdmissionSectionProps;
    notablealuminus: AluminusProps;
    featured_image: string;
    author: string;
    seo: {
      title?: string;
      seo: {
        seo_title?: string;
        seo_description?: string;
        seo_schema: string;
      };
    };
  };
}

// types/page.ts
import type {NextPage} from "next";
import type {ReactElement, ReactNode} from "react";

// Extended NextPage type with optional layout and header/footer visibility flags
export type NextPageWithLayout<P = {}, IP = P> = NextPage<P, IP> & {
  getLayout?: (page: ReactElement) => ReactNode;
  hideHeader?: boolean;
  hideFooter?: boolean;
};
