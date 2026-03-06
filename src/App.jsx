import React from 'react'
import Section1 from './components/Section1/Section1'
import Section2 from './components/Section2/Section2'

const App = () => {
  const users=[
    {
      img:'https://plus.unsplash.com/premium_photo-1668383207188-f5474588d674?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fHdvcmt8ZW58MHx8MHx8fDA%3D',
      color:'royalblue',
      intro:'',
      tag:'Satisfied'

    },
    {
      img:'https://images.unsplash.com/photo-1498758536662-35b82cd15e29?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDd8fHdvcmt8ZW58MHx8MHx8fDA%3D',
      color:'lightseagreen',

      intro:'',
      tag:'UnderServed'
    },
    {
      img:'https://plus.unsplash.com/premium_photo-1668383207188-f5474588d674?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fHdvcmt8ZW58MHx8MHx8fDA%3D',
      color:'orange',
      intro:'',
      tag:'UnderBanked'
    },
    {
      img:'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjV8fHdvcmt8ZW58MHx8MHx8fDA%3D',
      color:'black',
      intro:'',
      tag:'Underwear'
    },
    
  ]
  return (
    <div>
      <Section1 users={users}  />
      {/* <Section2/> */}
    </div>
  )
}

export default App