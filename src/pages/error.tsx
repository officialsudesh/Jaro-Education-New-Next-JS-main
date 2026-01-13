import ErrorCompo from "@/components/thanks-erorrs/errorcompo";
import MetaSeo from "@/layout/metaSeo";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";

const ErrorPage = () => {
  const router = useRouter();
  const [showError, setShowError] = useState(false);

  useEffect(() => {
    if (!router.isReady) return;

    // First, show the error
    setShowError(true);

    // Then, redirect after 3 seconds
    const timer = setTimeout(() => {
    // Force a full page reload to the homepage
    window.location.href = "/";    }, 500);

    return () => clearTimeout(timer);
  }, [router.isReady]);

  return <MetaSeo title={""}>{showError && <ErrorCompo />}</MetaSeo>;
};

export default ErrorPage;
