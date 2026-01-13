import Link from 'next/link';
import React from 'react';
import { Card, Col, Container, Row } from 'react-bootstrap';
import styles from './financial.module.scss';
import { FinacialProps } from '@/type/universitydetails';


const FinancialAid: React.FC<FinacialProps> = ({ heading, cards }) => {
  return (
    <div className={`${styles.financial_aid} secPad mb-0`}>
      <Container>
        <h6 className='ft_64 text-center pb-md-3'>{heading}</h6>
        <Row className='gy-4'>
          {cards.map((card, index) => (
            <Col md={6} key={index}>
              <Card className={`${styles.skill_calculator}`}>
                <h5>{card.heading}</h5>
                <p>{card.description}</p>
                <Link href={card.cta_url} className='btnView d-inline-block'>
                  {card.cta_text}
                </Link>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default FinancialAid;
