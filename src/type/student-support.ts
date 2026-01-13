export interface StudentSupportFormProps {
  data: {
    banner: StudentSupportProps;
  };
}

export interface StudentSupportProps {
  title: string;
  description: string;
  image: string;
  query_assistance: string;
  working_hours: string;
  contact_info: contactInfoArr[];
  checkboxes: checkBoxArr[];
  banner: {
    title: string;
    description: string;
    image: string;
    query_assistance: string;
    working_hours: string;
    contactinfo: contactinfo[];
    checkboxes: checkBoxArr[];
    leadgen_form_data: {
      country: arrayOfDD[];
      citys: arrayOfDD[];
      enquerydomains: arrayOfDD[];
      workexperiances: arrayOfDD[];
      designations: arrayOfDD[];
      departments: arrayOfDD[];
      universitys: arrayOfDD[];
      programes: arrayOfDD[];
      querytype: arrayOfDD[];
    };
  };
}

export interface offcanvaswithFormProps {
  title: string;
  description: string;
  image: string;
  query_assistance: string;
  working_hours: string;
  contact_info: contactInfoArr[];
  checkboxes: checkBoxArr[];
  banner: {
    title: string;
    description: string;
    image: string;
    query_assistance: string;
    working_hours: string;
    contactinfo: contactinfo[];
    checkboxes: checkBoxArr[];
    leadgen_form_data: {
      country: arrayOfDD[];
      citys: arrayOfDD[];
      enquerydomains: arrayOfDD[];
      workexperiances: arrayOfDD[];
      designations: arrayOfDD[];
      departments: arrayOfDD[];
      universitys: arrayOfDD[];
      programes: arrayOfDD[];
      querytype: arrayOfDD[];
    };
  };
}
export interface arrayOfDD {
  value: string;
  label: string;
}
export interface contactinfo {
  icon: string;
  label: string;
  content: string;
  ctalink: string;
}
export interface checkBoxArr {
  text: string;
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
