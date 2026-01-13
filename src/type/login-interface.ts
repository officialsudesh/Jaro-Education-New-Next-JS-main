export interface LoginFlowProps {
    data :
    {
        seo: {
            title: string;
            seo: {
              seo_title: string;
              seo_description: string;
            };
        };
        logindata:LoginProps;
    }
}  

export interface LoginProps {
    logo:string;
    heading:string;
    formheading:string;
    formsubheading:string;
    login_bg_image:string;
    logincards: cardsArr[];
}   

export interface cardsArr {
    cards_description:string;
    cards_name:string;
    cards_short_description:string;
    cards_image: string;
}   

export interface loginformdata {
    cards_description:string;
    cards_name:string;
    cards_short_description:string;
    cards_image: string;
}   

export interface LoginFormProps {
    heading:string;
    subheading:string;
}   