export interface BootcampPageProps {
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
    referalbanner: BootcampBannerProps;
    learnindustry: LearnIndustryProps;
    keyheighlights: BootcampKeyhighlightsProps;
    universitytabs: MoreCourserPropsTabs;
    certificate: CertificateProps;
    voice: VoiceBootcampProps;
    faq: BotcampFaq;
  };
}

export interface BootcampBannerProps {
  title: string;
  shortdescription: string;
  image: string;
  cta_text: string;
  cta_url: string;
  contact_text: string;
  contact_url: string;
}

export interface LearnIndustryProps {
  heading: string;
  cards: industryCards[];
}

export interface industryCards {
  title: string;
  logo: string;
  featured_image: string;
  designation: string;
}

export interface BootcampKeyhighlightsProps {
  heading: string;
  short_description: string;
  description: string;
  image: string;
}

export interface MoreCourserPropsTabs {
  //  coursescard?: cardInterface[];
  heading: string;
  cta_text: string;
  cta_url: string;
  viewlinktext: string;
  tabstaxonomy: Tabstaxonomy[];
  viewurl: string;
  duration_years: string | number;
}

export interface Tabstaxonomy {
  taxonomys: string;
  taxonomyselections: Taxonomyselections[];
}

export interface Taxonomyselections {
  application_text: string;
  courses_duration_text: string;
  title: string;
  content: string;
  duration: string;
  start_date: string;
  end_date: string;
  date_published: string;
  slug: string;
  admission_close_cat: string;
  featured_image: string;
}

export interface CertificateProps {
  heading: string;
  description: string;
  certificate: string;
  cta_text: string;
  cta_url: string;
}

export interface VoiceBootcampProps {
  heading: string;
  cards: BootcampVoiceCard[];
}
export interface BootcampVoiceCard {
  description: string;
  author_name: string;
  author_designation: string;
  image: string;
}

export interface BotcampFaq {
  heading_faq: string;
  sub_heading_faq: string;
  cards: CardContent[];
}
export interface CardContent {
  post_title: string;
  content: string;
}
