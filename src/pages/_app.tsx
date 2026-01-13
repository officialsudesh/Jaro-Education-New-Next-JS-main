import type { AppProps as NextAppProps } from "next/app";
import "bootstrap/dist/css/bootstrap.min.css";
import "@/styles/main.scss";
import Header from "@/layout/Header";
import Footer from "@/layout/Footer";
import { CourseUniversityProvider } from "@/store/courses-universities-context";
import { UFFIlterContextProvider } from "@/store/university-finder-context";
// import Script from "next/script";

type AppProps = NextAppProps & {
  menuData?: any;
  footerData?: any;
};

import Router, { useRouter } from "next/router";
import NProgress from "nprogress";
import "nprogress/nprogress.css";
import { useEffect, useState } from "react";
import Script from "next/script";
// import {getMenuData} from "../../libs/header-api-call";
// import { getFooterData } from "../../libs/footer-api-call";

// Configure NProgress
NProgress.configure({ showSpinner: false, speed: 400, minimum: 0.1 });

// Start NProgress on route change
Router.events.on("routeChangeStart", () => NProgress.start());
Router.events.on("routeChangeComplete", () => NProgress.done());
Router.events.on("routeChangeError", () => NProgress.done());

export default function App({ Component, pageProps }: AppProps) {
  const [menuData, setMenuData] = useState<any>(null);
  // const [footerData, setFooterData] = useState<any>(null);

  // Fetch header & footer client-side
  // useEffect(() => {
  //   Promise.all([getMenuData()])
  //     .then(([menu]) => {
  //       setMenuData(menu);
  //     })
  //     .catch((err) => console.error("Error loading layout data:", err));
  // }, []);

  useEffect(() => {
    async function headerData() {
      try {
        const res = await fetch("/api/header-nav", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
        });
        const data = await res.json();
        setMenuData(data);
        console.log(data, "headerNav");
      } catch (error) {
        console.error("Error fetching header nav:", error);
      }
    }

    headerData(); // Call it here
  }, []);

  const { hideHeader, hideFooter } = pageProps;
  useEffect(() => {
    const handleContextMenu = (event: MouseEvent) => {
      event.preventDefault();
    };
    document.addEventListener("contextmenu", handleContextMenu);
    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
    };
  }, []);
  const router = useRouter();
  useEffect(() => {
    const isPagesRoute = router.asPath.includes("pages");
    console.log(isPagesRoute, "isPagesRouteisPagesRoute");
    if (isPagesRoute) {
      document.body.style.overflowX = "hidden";
    } else {
      document.body.style.overflowX = "";
    }
  }, []);
  // recaptch code
  useEffect(() => {
    const blockedRoutes = ["/pages", "/channel"];

    if (blockedRoutes.some((path) => router.asPath.startsWith(path))) {
      return;
    }

    const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
    if (!siteKey) {
      console.warn("⚠️ reCAPTCHA site key is missing in .env.local");
      return;
    }

    // Inject reCAPTCHA v3 script
    const script = document.createElement("script");
    script.src = `https://www.google.com/recaptcha/api.js?render=${siteKey}`;
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  //** Hide Header & Footer for B2B Pages **//
  const [isClient, setIsClient] = useState(false);
  useEffect(() => {
    setIsClient(true);
  }, []);
  const hideHeaderFooterRoutes = [
    "/b2b-rsb-retail-india-ltd",
    "/b2b-sutherland",
    "/b2b-hcl-tech",
    "/b2b-rapido",
    "/b2b-northern-trust",
    "/b2b-bfil",
    "/b2b-digitide",
    "/b2b-dtdc",
    "/b2b-hdfc",
    "/b2b-iifl",
    "/b2b-inventia",
    "/b2b-kalpataru",
    "/b2b-northern-trus",
    "/b2b-rapido",
    "/b2b-rsb-retail-india-ltd",
    "/b2b-sapphirefood",
    "/b2b-test-aditya-birla-sun-life-insurance",
    "/skoda-auto",
    "/wns",
    "/b2b-altruist",
    "/bharo-udaan-kamiyabi-ki",
    "/bharo-udaan-kamiyabi-ki-mba",
    "/b2b-pnb-metlife",
  ];

  const autoHide = isClient && hideHeaderFooterRoutes.includes(router.asPath);
  //** Hide Header & Footer for B2B Pages **//

  return (
    <>
      {!autoHide && !hideHeader && <Header headerDataa={menuData} />}
      <main className="wrapper">
        <CourseUniversityProvider>
          <UFFIlterContextProvider>
            <Component {...pageProps} />
          </UFFIlterContextProvider>
        </CourseUniversityProvider>
      </main>
      {!autoHide && !hideFooter && <Footer />}

      {/* Tawk.to Chat Widget */}
      {!autoHide && !hideFooter && (
        <Script
          id="tawk-to"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              var Tawk_API = Tawk_API || {}, Tawk_LoadStart = new Date();
              (function () {
                var s1 = document.createElement("script"),
                    s0 = document.getElementsByTagName("script")[0];
                s1.async = true;
                s1.src = 'https://embed.tawk.to/659e23e68d261e1b5f515d8a/1hjorofh5';
                s1.charset = 'UTF-8';
                s1.setAttribute('crossorigin', '*');
                s0.parentNode.insertBefore(s1, s0);
              })();
            `,
          }}
        />
      )}
    </>
  );
}

// App.getInitialProps = async (appContext: any) => {
//   const menuData = await getMenuData();

//   const appProps = await (
//     await import("next/app")
//   ).default.getInitialProps(appContext);

//   return {...appProps, menuData};
// };
