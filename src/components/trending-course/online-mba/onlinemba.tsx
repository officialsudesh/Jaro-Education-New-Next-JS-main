import React from 'react'
import styles from './onlinemba.module.scss'
import { OnlineProps } from '@/type/in-demand-course'

const Onlinemba:React.FC <OnlineProps> = ({heading,careers}) => {
  return (
    <section className={`${styles.onlinemba}`}>
        <div className={`${styles.bg_blueee}`}>
            <h2 className='text-center text-white' dangerouslySetInnerHTML={{ __html: heading }}></h2>
            <div className={`${styles.gridss}`}>
              {careers.map((el, index) => (
                <div className={`${styles.gridss_card}`} key={index}>
                    <h5 className='fs-24 text-white pb-2'>{el.title}</h5>
                    <p className='fs-14 text-white'>{el.subtitle}</p>
                </div>
              ))}
              </div>
        </div>
    </section>
  )
}

export default Onlinemba
