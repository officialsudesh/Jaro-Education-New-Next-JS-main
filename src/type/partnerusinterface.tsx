export interface LeadGenProps {
  data: {
    banner: PartnerUsProps;
  };
}

export interface PartnerUsProps {
  title: string;
  description: string;
  image: string;
  query_assistance: string;
  working_hours: string;
  contact_info: contactInfoArr[];
  checkboxes: checkBoxArr[];
  leadgen_form_data: {
    country: optionsProps[];
    citys: optionsProps[];
    universitys: optionsProps[];
    programes: optionsProps[];
  };
}
export interface optionsProps {
  value: string;
  label: string;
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
