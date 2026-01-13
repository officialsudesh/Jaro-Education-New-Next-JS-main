import ThanksCompo from "@/components/thanks-erorrs/thankyou";
import MetaSeo from "@/layout/metaSeo";
import { useRouter } from "next/router";
import React, { useEffect } from "react";

const ThankYouPage = () => {
  const router = useRouter();

  useEffect(() => {
    if (!router.isReady) return;

    const timer = setTimeout(() => {
      router.push("/");
    }, 3000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <MetaSeo title={"thank-you"}>
      <ThanksCompo />
    </MetaSeo>
  );
};

export default ThankYouPage;
