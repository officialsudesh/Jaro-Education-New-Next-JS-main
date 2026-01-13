import React from 'react'
import InfoCards from './Cards';
import { AboutJaroProps } from '@/type/counterInterface';

const AboutJaro: React.FC<AboutJaroProps> = ({ cards, layout }) => {
  return (
    <div className='jar-spacing-60 px-3 px-md-0'>
        <InfoCards cards={cards} layout={layout} />
    </div>
  )
}

export default AboutJaro;
