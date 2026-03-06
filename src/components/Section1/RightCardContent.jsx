import React from 'react'

const RightCardContent = (props) => {
  return (
     <div className='absolute top-0 left-0 h-full w-full p-7 flex      flex-col justify-between'>
          <h2 className='bg-white h-10 w-10 rounded-full flex justify-center items-center font-semibold '>{props.id+1}</h2>
          <div>

            <p className='text-shadow-2xs text-lg leading-relaxed text-white mb-10'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Iusto est beatae architecto ullam repellendus voluptatem.</p>
            <div className='flex justify-between'>
              <button style={{backgroundColor:props.color}} className=' text-white font-medium px-8 py-3 rounded-full'>{props.tag}</button>
              <button className='text-white font-medium px-4 py-3 rounded-full'><i className="ri-arrow-right-line"></i></button>
            </div>
          </div>
        </div>
  )
}

export default RightCardContent