import React from 'react';
import CountUp from 'react-countup';
import { Col, Container } from 'react-bootstrap';
import styles from "./growthoutcome.module.scss"
import ListItems from '../common/listItems';
import { CounterDataProps } from '@/type/courseDetails';


type HighlightsProps = CounterDataProps

const GrowthOutcome: React.FC<HighlightsProps> = ({ growthData, listheading, highlights, heading }) => {
  return (
    <Container>
        <h2 className='raleway-ff cmn_title text-center mb-3 mb-md-5'>{heading}</h2>
        <Col md={10} className='mx-auto'>
            <div className={`${styles['jar-counter-wraper']} align-items-center`}>
                <div className={`${styles['jar-counter-grid2']}`}>
                    {growthData?.map((data, index) => {
                        const isNumber = typeof data.nums_counts === "number";
                        return (
                        <div className={`${styles['jar-counter-grid2__item']}`} key={index}>
                            <h3>
                            {isNumber ? (
                                <CountUp
                                start={0}
                                end={data.nums_counts as number}
                                enableScrollSpy={true}
                                scrollSpyOnce={true}
                                scrollSpyDelay={500}
                                separator=""
                                />
                            ) : (
                                data.nums_counts
                            )}
                            {data.number_sufix}
                            </h3>
                            <p className='fs-24'>{data.countdescription}</p>
                        </div>
                        );
                    }) || null }
                    
                </div>
                <div className="px-3 px-md-0">
                    <h4 className={`fs-24 raleway-ff mb-3 ${styles['jar-section-subheading']}`}>{listheading}</h4>
                    <div className={`${styles['jara-opturinitiesinfo']} jar-jobsinfo`}>
                        <ListItems highlights={highlights} />
                    </div>
                </div>
            </div>
        </Col>
    </Container>
  );
};

export default GrowthOutcome;
