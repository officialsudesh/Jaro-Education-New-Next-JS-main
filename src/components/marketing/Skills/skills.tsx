import React from 'react'
import styles from './skills.module.scss'
import { Container } from 'react-bootstrap'
import { SkillProps } from '@/type/in-demand-course'
import useAnimateSections from '@/hooks/ScrollAnimate'

const Skills:React.FC  <SkillProps> = ({heading, description, jobskills}) => {

  const animations = [
    {
      selector: ".skills-element",
      yOffset: 100,
      duration: 1.3,
      delay: 0.5,
    },
  ];

  useAnimateSections(animations);


  return (
    <section className={`${styles.skills} secPad skills-element`}>
        <Container className='primary-container'>
            <h2 className='text-center'>{heading}</h2>
            <h4 className='mt-md-3 mb-md-4 pb-md-3 text-center fs-24'>{description}</h4>
            <div className={`${styles.pillsbuttons}`}>
                {jobskills.map((skill, index) => (
                    <p className='fs-14' key={index}>{skill.pills_titles}</p> 
                ))}
            </div>
        </Container>
    </section>
  )
}

export default Skills
