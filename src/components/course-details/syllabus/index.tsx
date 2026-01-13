import React from 'react'
import TabsComponent from './tabs';
import { Col, Container } from 'react-bootstrap';
import { MaintabProps } from '@/type/courseDetails';

// export interface MaintabProps extends TabsComponentProps {
//   heading: string;
//   }

const Syllabus: React.FC<MaintabProps> = ({ heading, semesterstabscontent }) => {
  return (
    <Container>
        <Col className='mx-auto' md={10}>
          <h2 className='fs-24 text-center mb-4 jar-mob-heading'>{heading}</h2>
          <TabsComponent tabData={semesterstabscontent} />
        </Col>
    </Container>
  )
}

export default Syllabus;