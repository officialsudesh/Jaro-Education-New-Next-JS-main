import React from "react";
import Image from "next/image";
import { SubSectionTitle } from "@/components/homepage/common-heading";
import { Container, Row } from "react-bootstrap";
import styles from "./DRHP.module.scss"
import { Draftcard } from "@/type/counterInterface";


const DRHP: React.FC<Draftcard> = ({
  image,
  heading,
  subheading,
  cta_text,
  cta_url,
  cta_text_one,
  cta_url_one
}) => {
  return (
        <Container>
            <Row>
                <div className={`${styles["jar-media-grid"]} jar-radius-32 align-items-center`}>
                    <div className={`${styles["jar-media-leftcnt"]}`}>
                        <SubSectionTitle
                            titletext={heading}
                            description={subheading}
                            cta_text={cta_text}
                            cta_url={cta_url}
                            cta_text_one={cta_text_one}
                            cta_url_one = {cta_url_one}
                            size="small"
                        />
                    </div>
                    
                    <div className={`${styles["jar-media-fig"]} mt-4 mt-md-0`}>
                        <Image src={image} alt={heading} width="744" height="670" />
                    </div>
                </div>
            </Row>
        </Container>
  );
};

export default DRHP;
