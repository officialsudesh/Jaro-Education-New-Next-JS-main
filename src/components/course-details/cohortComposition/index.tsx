import React from 'react';
import { Col, Container } from 'react-bootstrap';
import TabsComponent from './tabs';
import styles from "./cohort.module.scss";
import { MainTabVProps } from '@/type/courseDetails';

const CohortComposition: React.FC<MainTabVProps> = ({ heading, expcontent }) => {
  return (
    <section className='jar-spacing-80 pt-0'>
      <Container>
        <Col md={10} className='mx-auto'>
          <div className='jar-bginfo jar-radius-32 p-4 p-md-5'>
            <h2 className={`raleway-ff cmn_title mb-2 mb-md-4 pb-md-2 poppins-500 ${styles['jar-industry-heading']}`}>{heading}</h2>
            <div className={styles['jar-tabs-container']}>
              <TabsComponent expcontent={expcontent} heading={''}  />
            </div>
          </div>
        </Col>
      </Container>
    </section>
  );
};

export default CohortComposition;
