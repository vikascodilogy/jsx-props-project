import React from 'react'
import 'remixicon/fonts/remixicon.css'
import RightCard from './RightCard'

const RightContent = (props) => {
  console.log(props.users )
  return (
    <div id='right' className='h-full rounded-4xl overflow-x-auto w-2/3 p-4 flex flex-nowrap gap-10'>

      {props.users.map(function(elem,idx){
        return <RightCard key={idx} color={elem.color}  id={idx} img={elem.img} tag={elem.tag}/>
      })}
        {/* <RightCard/>
        <RightCard/>
        <RightCard/> */}

        
        
    </div>
  ) 
}

export default RightContent