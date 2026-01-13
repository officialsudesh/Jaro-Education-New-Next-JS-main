import React from 'react'
import { Container } from 'react-bootstrap';
import { SkillDisclaimerPRops } from '@/type/skillgapinterface';
import styles from './disclaimer.module.scss';

const Disclaimer : React.FC<SkillDisclaimerPRops> = ({content}) => {
  return (
    <section className={`${styles.Disclaimer} secPad pt-md-4`} >
        <Container>
            <div  dangerouslySetInnerHTML={{ __html: `${content}` }}></div>
        </Container>
    </section>
  )
}

export default Disclaimer;