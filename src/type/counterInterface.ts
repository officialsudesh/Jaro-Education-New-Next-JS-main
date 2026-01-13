// export interface CardData {
//   id: number;
//   description: string;
// }

// export interface CardSectionProps {
//   cards: CardData[];
// }

export interface AboutProps {
  title: string;
  heading: string;
  image: string;
  cards: { content: string }[];
  counts: { id: number; title: string; count: number }[];
}

export interface CardProps {
  boardcard: CardProps[];
  card_title: string;
  card_desc: string;
  dire_cta_text?: string;
  dire_cta_url?: string;
  comm_cta_text?: string;
  comm_cta_url?: string;
  tags?: string[];
}

export interface AboutJaroProps {
  cards: CardProps[];
  layout: "fullwidth" | "halfwidth";
}

export interface FinancialProps {
  heading: string;
  subheading: string;
  financial_post: {
    post_title: string;
    post_url?: string;
    content: string;
    featured_image: string;
    cta_text: string;
    cta_url: string;
    file_upload?: string;
  }[];
}

export interface Draftcard {
  image: string;
  heading: string;
  subheading: string;
  cta_text: string;
  cta_url: string;
  cta_url_one?:string;
  cta_text_one? : string;
}

export interface CodePolicyProps {
  heading: string;
  subheading: string;
  cta_text: string;
  cta_url: string;
  image: string;
  card_title: string;
  card_desc: string;
  card_cta_text: string;
  card_cta_url?: string;
  card_cta_file: string;
}

export interface InvestorData {
  data: {
    seo: any;
    video: {
      boost_your_image: string;
      career_cta: string;
      career_description: string;
      cta_lable: string;
      heading: string;
      video_file: string;
      video_url: string;
    };
    draftcard: Draftcard; // Add draftcard here
    codespolicy: CodePolicyProps;
    financial: FinancialProps;
    board_cards: CardProps;
    about: AboutProps;
  };
}
