import React from "react";
import MetaSeo from "@/layout/metaSeo";
import LoginFlow from "@/components/login-flow";
import {LoginFlowProps} from "@/type/login-interface";
import {GetServerSidePropsContext} from "next";
// import ContactForm from "@/components/contact";

type LoginPageProps = {
  loginData: LoginFlowProps;
  fullUrl: string;
};

export async function getServerSideProps(ctx: GetServerSidePropsContext) {
  try {
    const showData = await fetch(
      `${process.env.NEXT_PUBLIC_BASE_API_URL}login-page`,
      {
        method: "POST",
      }
    );
    const loginData = await showData.json();
    const host = ctx.req.headers.host;
    const protocol = "https";
    const fullUrl = `${protocol}://${host}${ctx.resolvedUrl}`;
    return {
      props: {loginData, fullUrl, fallback: false},
    };
  } catch (error) {
    return {props: {error: error}};
  }
}

const LoginPage: React.FC<LoginPageProps> = ({loginData, fullUrl}) => {
  const data = loginData.data;

  return (
    <MetaSeo
      title={data.seo.seo.seo_title}
      description={data.seo.seo.seo_description}
      keywords={data.seo.seo.seo_description}
      conicalUrl={fullUrl}>
      <LoginFlow
        logo={data.logindata.logo}
        heading={data.logindata.heading}
        formheading={data.logindata.formheading}
        formsubheading={data.logindata.formsubheading}
        login_bg_image={data.logindata.login_bg_image}
        logincards={data.logindata.logincards as []}
      />
    </MetaSeo>
  );
};

export default LoginPage;
