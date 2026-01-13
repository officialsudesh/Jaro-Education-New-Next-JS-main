import { SubSectionTitle } from '@/components/homepage/common-heading';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import FinancialCards from '../FinacialInforamtion/FinacialCards';
import styles from '../FinacialInforamtion/finacialinformation.module.scss'
import { CodePolicyProps } from '@/type/counterInterface';


const CodePolicy: React.FC<CodePolicyProps> = ({
  heading,
  subheading,
  cta_text,
  cta_url,
  image,
  card_title,
  card_desc,
  card_cta_text,
  card_cta_file,
}) => {
  return (
      <Container>
          <Col className='mx-auto' md={{ span: 10}}>
            <div className={`text-center px-md-4 d-grid gap-1 ${styles['jar-codepolicy']}`}>
              <SubSectionTitle
                titletext={heading}
                description={subheading}
                cta_text={cta_text}
                cta_url={cta_url}
                margin= 'auto'
              />
            </div>
            <Row id="industryReport" className='jar-spacing-60 pb-md-4'>
            <FinancialCards
                imageUrl={image}
                heading={card_title}
                description={card_desc}
                linkText={card_cta_text}
                linkUrl={card_cta_file}
                />
            </Row>
          </Col>
      </Container>
  );
};

export default CodePolicy;
