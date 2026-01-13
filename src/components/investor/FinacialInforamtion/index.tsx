import { SubSectionTitle } from '@/components/homepage/common-heading';
import React from 'react';
import { Col, Container, Row } from 'react-bootstrap';
import style from "./finacialinformation.module.scss"
import FinancialCards from './FinacialCards';
import { FinancialProps } from '@/type/counterInterface';


const FinacialInformation: React.FC<FinancialProps> = ({
  heading,
  subheading,
  financial_post
}) => {
  return (
    
      <Container>
        <div className={`jar-bg-pri jar-radius-32 text-white ${style["jar-bg-rec"]}`}>
          <Col className='mx-auto' md={{ span: 11}}>
            <div className='text-center px-2 px-md-4 d-grid gap-3'>
              <SubSectionTitle
                titletext={heading}
                description={subheading}
                size="large"
              />
            </div>
            <Row className='pt-3 pt-md-5'>
              {financial_post.map((post, index) => (
                <FinancialCards
                key={index}
                imageUrl={post.featured_image} // Use default if no image
                heading={post.post_title}
                description={post.content} // You can modify this if needed
                linkText={post.cta_text}
                linkUrl={post.cta_url}
                isHorizontal={true}
                />
              ))}
            </Row>
          </Col>
        </div>
      </Container>
  );
};

export default FinacialInformation;
