import ErrorCompo from "@/components/thanks-erorrs/errorcompo";
import MetaSeo from "@/layout/metaSeo";
import { useRouter } from "next/router";
import { useEffect } from "react";

export default function Custom404() {
  const router = useRouter();

  useEffect(() => {
    if (!router.isReady) return;

    const timer = setTimeout(() => {
    // Force a full page reload to the homepage
      window.location.href = "/";
    }, 500);

    return () => clearTimeout(timer);
  }, [router]);
  return (
    <MetaSeo title={""}>
      <ErrorCompo />
    </MetaSeo>
  );
}
