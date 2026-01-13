import {mapsProps} from "./interface";

export interface refarrelsProps {
  data: {
    seo: {
      title: string;
      seo: {
        seo_title: string;
        seo_description: string;
        seo_schema: string;
      };
    };
    referalbanner: {
      layout: string;
      heading: string;
      shortdescription: string;
      image: string;
      video_link: string;
      explore_text: string;
      explore_link: string;
      explore_university: string;
      explore_university_link: string;
    };
    process: {
      layout: string;
      heading: string;
      details: detailsArr[];
    };
    referform: {
      image: string;
      heading: string;
      description: string;
      cta_text: string;
      cta_link: string;
      formheading: string;
      formshortdescription: string;
      term_condition_checkone: string;
      term_condition_checktwo: string;
    };
    confused: {
      heading_still: string;
      short_still: string;
      cta_url_still: string;
      cta_text_still: string;
      image: string;
    };
    faq: {
      heading_faq: string;
      sub_heading_faq: string;
      cards: cardsArr[];
    };
    map_section: mapsProps;
    years: yearaArr[];
  };
}
export interface yearaArr {
  year: string;
}
export interface cardsArr {
  post_title: string;
  content: string;
}
export interface detailsArr {
  title: string;
  description: string;
}
