import { useEffect, useState } from "react";
import { useRouter } from "next/router";

export type UtmParams = {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_term: string;
  utm_content: string;
  page_url: string;
  utm_id: string;
  // page_name: string;
};

const defaultUTM: UtmParams = {
  utm_source: "",
  utm_medium: "",
  utm_campaign: "",
  utm_term: "",
  utm_content: "",
  page_url: "",
  utm_id: "",
  // page_name: "Homepage",
};

export function useStoredUtmParams(): UtmParams {
  const router = useRouter();
  const [utm, setUtm] = useState<UtmParams>(defaultUTM);
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    if (!router.isReady || initialized) return;

    const searchParams = new URLSearchParams(window.location.search);

    const utmFromUrl: UtmParams = {
      utm_source: searchParams.get("utm_source") || "",
      utm_medium: searchParams.get("utm_medium") || "",
      utm_campaign: searchParams.get("utm_campaign") || "",
      utm_term: searchParams.get("utm_term") || "",
      utm_content: searchParams.get("utm_content") || "",
      utm_id: searchParams.get("utm_id") || "",
      page_url: window.location.href,
      // page_name:
      //   router.pathname === "/"
      //     ? "Homepage"
      //     : decodeURIComponent(router.pathname)
      //         .replace(/^\/|\/$/g, "")
      //         .split("/")
      //         .pop()
      //         ?.replace(/-/g, " ")
      //         .replace(/\b\w/g, (c) => c.toUpperCase()) || "Homepage",
    };

    const hasUTMParams = Array.from(searchParams.keys()).some((key) =>
      key.startsWith("utm_")
    );

    if (hasUTMParams) {
      sessionStorage.setItem("utm_params", JSON.stringify(utmFromUrl));
      setUtm(utmFromUrl);
    } else {
      const stored = sessionStorage.getItem("utm_params");
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          setUtm({
            ...defaultUTM,
            ...parsed,
            page_url: parsed.page_url || window.location.href,
            // page_name:
            //   parsed.page_name ||
            //   (router.pathname === "/"
            //     ? "Homepage"
            //     : decodeURIComponent(router.pathname)
            //         .replace(/^\/|\/$/g, "")
            //         .split("/")
            //         .pop()
            //         ?.replace(/-/g, " ")
            //         .replace(/\b\w/g, (c) => c.toUpperCase()) || "Homepage"),
          });
        } catch (err) {
          console.error("Invalid UTM data in sessionStorage", err);
          setUtm({
            ...defaultUTM,
            page_url: window.location.href,
            // page_name: "Homepage",
          });
        }
      } else {
        setUtm({
          ...defaultUTM,
          page_url: window.location.href,
          // page_name: "Homepage",
        });
      }
    }

    setInitialized(true);
  }, [router.isReady, initialized]);

  return utm;
}
