export interface PrvacyProps {
  data: {
    seo: {
      title: string;
      seo: {
        seo_title: string;
        seo_description: string;
        seo_schema: string;
      };
    };
    banner: PrivacyBannerProps;
    privacycontent: PrivacyPolicyContentProps;
    form_section: PrivacyTalkUsProps;
  };
}

export interface PrivacyBannerProps {
  image: string;
  heading: string;
}

export interface PrivacyPolicyContentProps {
  content: string;
}
export interface PrivacyTalkUsProps {
  form_heading: string;
  form_description: string;
  timing: string;
  list: ListArr[];
}
export interface ListArr {
  talk_images: string;
  heading: string;
  content: string;
}
