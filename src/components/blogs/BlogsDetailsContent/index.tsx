/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import styles from "./blogDetails.module.scss";
import Image from "next/image";
import Link from "next/link";
import EllispeLeft from "../../../../public/images/EllipseLeft.png";
import EllispeRight from "../../../../public/images/EllipseRight.png";
import {Accordion} from "react-bootstrap";

const BlogsDetailsBelowContent = ({BlogsDetailsBelowContentData}: any) => {
  // console.log("BlogsDetailsBelowContentData", BlogsDetailsBelowContentData);

  const handleScroll = (id: any) => {
    const section = document.getElementById(id);
    if (section) {
      const headerOffset = 100;
      const elementPosition =
        section.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  const tableOfContents =
    BlogsDetailsBelowContentData?.tableofcontent?.content_table.map(
      (tab: any) => ({
        id: tab?.heading,
        title: tab?.heading,
        content: tab?.description,
      })
    );

  const socialMediaLinks = BlogsDetailsBelowContentData?.social_links.map(
    (tab: any) => ({
      name: tab?.heading,
      icon: tab?.image,
      url: tab?.link,
    })
  );

  return (
    <section className={styles.BlogsDetailsBelowContentsection}>
      <div className="tertiary-container d-flex justify-content-around">
        <div className={styles.custom_container}>
          <div
              className={`${styles.headContent} mb-5`}
              dangerouslySetInnerHTML={{
                __html: BlogsDetailsBelowContentData?.content?.description,
              }}
          />

              {/* Table of content */}
              {BlogsDetailsBelowContentData?.tableofcontent?.heading && (
                <div className={styles.tableOfContent}>
                  <h2 className={styles.styles_h2}>
                    {BlogsDetailsBelowContentData?.tableofcontent?.heading}
                  </h2>
                  {tableOfContents?.map((item: any) => (
                    <p
                      key={item.id}
                      onClick={() => handleScroll(item.id)}
                      className={`pointer ${styles.tocItem}`}>
                      {item.title}
                    </p>
                  ))}
                  {BlogsDetailsBelowContentData?.faq && (
                    <p
                      onClick={() => handleScroll("Frequently Asked Questions")}
                      className={styles.tocItem}>
                      Frequently Asked Questions
                    </p>
                  )}
                 </div>
             )}
 
          <div className={styles.tableOfContentSection}>
            {tableOfContents?.map((item: any) => (
              <div key={item.id} id={item.id} className={styles.section}>
                <h2 className={styles.styles_h2}>{item.title}</h2>
                
                <div
                  className={`${styles.tableContentStyles} mb-5`}
                  dangerouslySetInnerHTML={{__html: item.content}}
                />
              </div>
            ))}

          {/* FAQ */}
            {BlogsDetailsBelowContentData?.faq && (
              <h4 className="mb-4">  
                {BlogsDetailsBelowContentData?.faq.heading}
              </h4>
            )}
            
            {BlogsDetailsBelowContentData?.faq && (
              <div
                className="col-md-12 fq-accordian-overide"
                id={"Frequently Asked Questions"}>
                <Accordion>
                  {BlogsDetailsBelowContentData?.faq?.cards?.map(
                    (el: any, ix: any) => (
                      <Accordion.Item
                        key={ix}
                        eventKey={`${ix}`}
                        className="border-0 p-0 focus-ring bg-transparent border fq-element">
                        <Accordion.Header className="bg-transparent border-0 fs-16 ">
                          <div
                            dangerouslySetInnerHTML={{
                              __html: `${el.post_title}`,
                            }}></div>
                        </Accordion.Header>
                        <Accordion.Body className="bg-transparent border-0 px-0">
                          <div
                            dangerouslySetInnerHTML={{
                              __html: `${el.content}`,
                            }}></div>
                        </Accordion.Body>
                      </Accordion.Item>
                    )
                  )}
                </Accordion>
              </div>
            )}
          </div>
        </div>


        {/* Scoial Media */}
        <div className="position-relative ms-auto">
          <div className={styles.media_icons}>
            {socialMediaLinks.map((media: any) => (
              <Link
                key={media.name}
                href={media.url}
                target="_blank"
                rel="noopener noreferrer">
                <Image
                  src={media.icon}
                  alt={media.name}
                  width={40}
                  height={40}
                />
              </Link>
            ))}
          </div>
        </div>
        <Image
          src={EllispeLeft}
          alt={"EllispeLeft"}
          className={styles.EllispeLeftstyles}
        />
        <Image
          src={EllispeRight}
          alt={"EllispeRight"}
          className={styles.EllispeRightstyles}
        />
      </div>
     
    </section>
  );
};

export default BlogsDetailsBelowContent;