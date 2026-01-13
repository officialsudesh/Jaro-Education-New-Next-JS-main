export interface LeadGenProps {
  data: {
    banner: LeadGenfromProps;
  };
}

export interface LeadGenfromProps {
  title: string;
  description: string;
  image: string;
  query_assistance: string;
  working_hours: string;
  contact_info: contactInfoArr[];
  checkboxes: checkBoxArr[];
  // leadgen_form_data: LeadGenFormDataItem[];
  leadgen_form_data: {
    country: Country[];
    cities: City[];
    enquerydomains: optionsProps[];
    workexperiances: optionsProps[];
    designation: string;
    citys: optionsProps[];
  };
}

export interface contactInfoArr {
  icon: string;
  label: string;
  content: string;
  ctalink: string;
}
export interface checkBoxArr {
  label: string;
  text: string;
}
export interface LeadGenFormDataItem {
  country: Country[];
  cities: City[];
  enquery_domains: EnquiryDomain[];
  work_experiance: WorkExperience[];
  designation: Designation[];
  citys: optionsProps[];
}
export interface optionsProps {
  label: string;
  value: string;
}
export interface Country {
  country: string;
}

export interface City {
  city: string;
}

export interface EnquiryDomain {
  domain: string;
}

export interface WorkExperience {
  experience: string;
}

export interface Designation {
  designation_name: string;
}
