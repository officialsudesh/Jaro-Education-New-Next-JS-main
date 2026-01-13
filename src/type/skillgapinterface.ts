export interface SkillProps {
  data: {
    seo: {
      title: string;
      seo: {
        seo_title: string;
        seo_description: string;
        seo_schema: string;
      };
    };
    banner: SkillBannerProps;
    whitecard: SkillTimerStamperProps;
    verticalcards: SkillTabProps;
    corporate_counters: skillCounterProps;
    skill_gap_score: SkillGapScoreProps;
    overview: OverviewProps;
    career_card: CareerDreamProps;
    testimonial_section: learnersProps;
    disclaimer_content: SkillDisclaimerPRops;
  };
}

export interface SkillBannerProps {
  image: string;
  heading: string;
  title: string;
  title_points: string;
  cta_linktext: string;
  cta_url: string;
}
export interface SkillTimerStamperProps {
  title: string;
  cta_link_text: string;
  cta_url: string;
}

export interface SkillTabProps {
  cards: TabCards[];
}
export interface TabCards {
  image: string;
  title: string;
  sub_title: string;
}

export interface skillCounterProps {
  heading: string;
  cards: counterData[];
}

export interface counterData {
  nums_counts: number;
  counts_title: string;
  number_sufix: string;
}
export interface SkillGapScoreProps {
  heading: string;
  cards: skillgapCards[];
}
export interface skillgapCards {
  title: string;
  sub_title: string;
}

export interface OverviewProps {
  heading: string;
  description: string;
  data: CardPlainProps[];
}

export interface CardPlainProps {
  heading: string;
  content: string;
}

export interface CareerDreamProps {
  title: string;
  sub_title: string;
  image: string;
  cta_link_text: string;
  cta_file: string;
  cta_url: string;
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
export interface SkillDisclaimerPRops {
  content: string;
}
