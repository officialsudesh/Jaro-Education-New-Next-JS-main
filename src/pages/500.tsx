import FiveHundredError from "@/components/thanks-erorrs/505Compo";
import MetaSeo from "@/layout/metaSeo";
import { useEffect } from "react";

export default function Custom500() {
  useEffect(() => {
    const timer = setTimeout(() => {
      // Force a full page reload to the homepage
      window.location.href = "/";
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <MetaSeo title={""}>
      <FiveHundredError />
    </MetaSeo>
  );
}
