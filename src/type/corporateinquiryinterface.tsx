export interface CorporateInquiryProps {
  data: {
    banner: CorporateInquiryFormProps;
  };
}

export interface CorporateInquiryFormProps {
  title: string;
  description: string;
  image: string;
  query_assistance: string;
  working_hours: string;
  contact_info: contactInfoArr[];
  checkboxes: checkBoxArr[];
  leadgen_form_data: {
    universitys: optionsProps[];
    citys: optionsProps[];
    country: optionsProps[];
    programes: optionsProps[];
  };
}
export interface optionsProps {
  label: string;
  value: string;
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
