import CourseDetailsList from '@/components/course-details/courseDetails'
import { CourseListProps } from '@/type/in-demand-course'
import React from 'react'

const Detailscourse :React.FC <CourseListProps> = ({details}) => {
  return (
    <div>
      <CourseDetailsList details={details} />
    </div>
  )
}

export default Detailscourse
