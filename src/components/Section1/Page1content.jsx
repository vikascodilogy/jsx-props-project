import React from 'react'
import RightContent from './RightContent'
import LeftContent from './LeftContent'

const Page1content = (props) => {
  return (
    <div className='pb-10 pt-6 flex items-center gap-10 px-18 h-[90vh]'>
        <LeftContent/>
        <RightContent users={props.users}/>
        
    </div>
  )
}

export default Page1content