import MultiStepForm from "@/components/ROI/form-quetions";
import MetaSeo from "@/layout/metaSeo";
import { Router, useRouter } from "next/router";
import { useEffect, useState } from "react";
import { Container } from "react-bootstrap";

const ROIPage = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_BASE_API_URL}reports`,
          {
            method: "POST",
          }
        );
        const finderData = await response.json();
        setData(finderData);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    }
    fetchData();
  }, []);

 const router = useRouter();
  const [canonicalUrl, setCanonicalUrl] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setCanonicalUrl(window.location.origin + router.asPath);
    }
  }, [router.asPath]);

  return (
    <MetaSeo title={"JE | ROI Page"} description={"JE | ROI Page"} conicalUrl={canonicalUrl}> 
      <section className="secPad pt-4">
        <div className="rightgradient"></div>
        <div className="leftgradient"></div>
        <Container className="primary-container">
          {data ? <MultiStepForm data={data} /> : <p>Loading...</p>}
        </Container>
      </section>
    </MetaSeo>
  );
};

export default ROIPage;
