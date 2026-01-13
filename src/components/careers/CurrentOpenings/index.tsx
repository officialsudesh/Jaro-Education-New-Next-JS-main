import React from 'react';
import { Col, Container } from 'react-bootstrap';
import TabsComponent from './tabs';
import { MainTabVProps } from '@/type/career';


const CurrentOpenings: React.FC<MainTabVProps> = ({ heading_career, description_career, openings}) => {
  return (
    <section className='jar-spacing-80 pt-0' id='job-openings'>
      <Container>
        <Col md={11} className='mx-auto'>
            <div className='text-center'>
                <h2 className='raleway-ff ft_36 blue_clr mb-3 mb-md-4'>{heading_career}</h2>
                <p className="fs-24 jar-clr-6d">{description_career}</p>
            </div>
            <div className={`pt-4 pt-md-5`}>
              <TabsComponent openings={openings}  />
            </div>
        </Col>
      </Container>
    </section>
  );
};

export default CurrentOpenings;
