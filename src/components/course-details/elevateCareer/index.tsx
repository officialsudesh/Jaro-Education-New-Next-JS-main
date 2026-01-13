import React from 'react'
import { SectionTitle } from '../common';
import { Col, Container, Row } from 'react-bootstrap';
import CareerCards from './Cards';
import { CardProps, SectionTitleProps } from "@/type/courseDetails";

interface ElevateCareerProps extends CardProps, SectionTitleProps { scrolltitle?: string;}

const ElevateCareer: React.FC<ElevateCareerProps> = ({ cards, titletext, description}) => {
  return (
    
    <Container>
        <Row>
            <Col md={{ span: 10}} className='text-center mx-auto'>
                <SectionTitle titletext={titletext} description={description} />
            </Col>
        </Row>
        <Row className='gy-4 pt-3 pt-md-5'>
            <CareerCards cards={cards} />
        </Row>
    </Container>
  )
}

export default ElevateCareer;
