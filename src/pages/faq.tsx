import MetaSeo from "@/layout/metaSeo";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { Accordion, Container, Form, InputGroup } from "react-bootstrap";
import { IoIosSearch } from "react-icons/io";
import ConfusedStill from "@/components/course-details/confusedStill";
import { GetServerSidePropsContext } from "next";

interface Tags {
  name: string;
  slug: string;
}

interface FAQ {
  title: string;
  content: string;
  slug: string;
  topics: string;
}

interface FAQDataProps {
  data?: {
    seo: {
      title: string;
      seo: {
        seo_title: string;
        seo_description: string;
        seo_schema: string;
      };
    };
    faq: {
      banner_image: string;
      topics_cat: Tags[];
      faqs: FAQ[];
    };
    confused: {
      layout: string;
      heading_still: string;
      short_still: string;
      cta_url_still: string;
      cta_text_still: string;
      image: string;
    };
  };
}

const fetchFAQData = async (search = "", topics: string[] = []) => {
  try {
    const response = await fetch(`/api/faq`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ search, topic: topics }),
    });

    const result = await response.json();

    return (
      result ?? {
        data: {
          faq: { banner_image: "", topics_cat: [], faqs: [] },
          confused: {},
        },
      }
    );
  } catch (error) {
    console.error("Error fetching FAQ data:", error);
    return null;
  }
};

const FAQPage = ({
  initialFAQData,
  fullUrl,
}: {
  initialFAQData: FAQDataProps;
  fullUrl: string;
}) => {
  const [faqData, setFaqData] = useState<FAQDataProps | null>(initialFAQData);
  const [inputValue, setInputValue] = useState("");
  const [inputSearch, setInputSearch] = useState("");
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  // debounceing the search input
  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^a-zA-Z\s]/g, "");
    setInputValue(value);
    // Clear the previous timer
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    // Wait 500ms before updating state
    debounceRef.current = setTimeout(() => {
      setInputSearch(value);
    }, 500);
  };

  // Handle checkbox selection
  const handleTopicChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = e.target;
    setSelectedTopics((prev) =>
      checked ? [...prev, value] : prev.filter((topic) => topic !== value),
    );
  };

  useEffect(() => {
    const fetchFilteredData = async () => {
      const newData = await fetchFAQData(inputSearch.trim(), selectedTopics);
      setFaqData(newData);
    };

    fetchFilteredData();
  }, [inputSearch, selectedTopics]);

  if (!faqData?.data) {
    return <p className="text-center text-danger">Loading FAQ data...</p>;
  }

  return (
    <MetaSeo
      title={
        faqData.data.seo.seo.seo_title || "Frequently Asked Questions | faq's"
      }
      description={
        faqData.data.seo.seo.seo_description ||
        "Frequently Asked Questions on jaro education | faq's"
      }
      keywords={
        faqData.data.seo.seo.seo_description ||
        "Frequently Asked Questions on jaro education | faq's"
      }
      type="Faq"
      schemaData={faqData.data.seo.seo.seo_schema}
      conicalUrl={fullUrl}
      faqs={faqData.data.faq.faqs}
    >
      <section className="secPad pt-md-4 pt-0">
        <Container>
          <div className="faq-element">
            <div className="fq-hero h-100 w-100 position-relative">
              <figure>
                <Image
                  src={faqData.data.faq.banner_image}
                  alt="FAQ Jaro Education"
                  width={800}
                  height={360}
                  className="img-fluid object-fit-cover w-100 fq-img"
                />
              </figure>

              <div className="fq-tags-input fq-element">
                {/* Search Box */}
                <div className="fq-search d-flex justify-content-center">
                  <InputGroup className="align-items-center gap-4">
                    <Form.Control
                      placeholder="Search FAQ's"
                      aria-label="Search FAQs"
                      aria-describedby="faq-search"
                      className="border-0 focus-ring p-0 fs-16"
                      autoFocus={true}
                      value={inputValue}
                      accept=""
                      onChange={handleChange}
                    />
                    <InputGroup.Text
                      id="faq-search"
                      className="bg-transparent border-0 p-0 pointer"
                    >
                      <IoIosSearch size={24} />
                    </InputGroup.Text>
                  </InputGroup>
                </div>

                {/* Topics Checkbox */}
                <div className="tags d-md-flex align-items-start">
                  <p className="fs-16 text-white flexnone pt-md-2">
                    Browse By Topic
                  </p>
                  <ul className="d-flex flex-wrap gap-3 align-items-center w-100 justify-content-md-center">
                    {faqData.data.faq.topics_cat.map((el, ix) => (
                      <li key={ix} className="tags-checkbox d-inline-block">
                        <input
                          type="checkbox"
                          name="topics"
                          id={`fq-tabs${ix}`}
                          value={el.slug}
                          className="d-none"
                          checked={selectedTopics.includes(el.slug)}
                          onChange={handleTopicChange}
                        />
                        <label
                          htmlFor={`fq-tabs${ix}`}
                          dangerouslySetInnerHTML={{
                            __html: `${el.name}`,
                          }}
                        ></label>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* FAQ Accordion */}
      <section className="secPad">
        <div className="leftgradient"></div>
        <Container>
          <div className="faq-accordion-element">
            <div className="col-md-10 mx-auto fq-accordian-overide">
              <Accordion>
                {faqData.data.faq.faqs.length > 0
                  ? faqData.data.faq.faqs.map((el, ix) => (
                      <Accordion.Item
                        key={ix}
                        eventKey={`${ix}`}
                        className="border-0 p-0 focus-ring bg-transparent border fq-element"
                      >
                        <Accordion.Header className="bg-transparent border-0 fs-16">
                          <h5
                            dangerouslySetInnerHTML={{
                              __html: `${el.title}`,
                            }}
                          ></h5>
                        </Accordion.Header>
                        <Accordion.Body className="bg-transparent border-0 px-0">
                          <div
                            dangerouslySetInnerHTML={{
                              __html: el.content,
                            }}
                          ></div>
                        </Accordion.Body>
                      </Accordion.Item>
                    ))
                  : "No Results"}
              </Accordion>
            </div>
          </div>
        </Container>
      </section>

      {/* Confused Section */}
      <section className="secPad mb-md-5 pb-md-5 mb-4 pb-0">
        <div className="faq-content-element">
          <ConfusedStill
            heading_still={faqData.data.confused.heading_still}
            short_still={faqData.data.confused.short_still}
            image={faqData.data.confused.image}
            cta_url_still={faqData.data.confused.cta_url_still}
            cta_text_still={faqData.data.confused.cta_text_still}
          />
        </div>
      </section>
    </MetaSeo>
  );
};

// Fetch initial data
export async function getServerSideProps(ctx: GetServerSidePropsContext) {
  // const baseUrl = process.env.NEXT_PUBLIC_BASE_API_URL;

  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_API_URL}faq/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ search: "", topic: [] }),
  });

  const initialFAQData = await res.json();

  const host = ctx.req.headers.host;
  const protocol = ctx.req.headers["x-forwarded-proto"] || "https";
  const fullUrl = `${protocol}://${host}${ctx.resolvedUrl}`;

  return {
    props: { initialFAQData, fullUrl },
  };
}

export default FAQPage;
