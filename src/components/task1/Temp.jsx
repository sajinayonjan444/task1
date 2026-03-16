import React from 'react'
import Childcard from './Childcards'
import group1 from'../../assets/images/group1.png'
import group2 from'../../assets/images/group2.png'
import group3 from'../../assets/images/group3.png'
import group4 from'../../assets/images/group4.png'
import rocket from '../../assets/images/rocket.png'

const card=[
  {
    id:1,
    title:"Start with clarity",
    subtitle:"Step into better learning path",
    description:"Overwhelmed by too many learning options? SkillShikshya provides a clear, curated roadmap from the start. Whether you're a beginner we have a path tailored to your growth.",
    bgColor:"bg-red-500",
    images:group2,
    side:"left"
  },
  {
    id:2,
    title:"Learn by Doing",
    subtitle:"Practical skills, real projects.",
    description:"Theory is great,but action is better. At SkillShikshya, you learn by doing. Hands-on projects and real-world scenario help you build, break and create-leading to true mastery.",
    bgColor:"bg-teal-700",
    images:group1,
    side:"right"
  },
  {
    id:3,
    title:"Get Mentored & Supported",
    subtitle:"You are not learning alone.",
    description:"Stuck or need feedback? SkillShikshya's community of mentors and learners has your back with live support, interactive discussions, and expert insights. You're nerver on your own.",
    bgColor:"bg-purple-900",
    images:group4,
    side:"left"
  },
  {
    id:4,
    title:"Achieve & Showcase",
    subtitle:"Build your portfolio, get job-ready.",
    description:"Your journey ends with achievement. Each completed project build a portfolio showcasing your skills and job readiness, bring your closer to that dream job, promotion, or your own venture.",
    bgColor:"bg-amber-700",
    images:group3,
    side:"right"
  }
]
const Parentcard = () => {
  return (

    
    <div className=' max-w-7xl mx-auto px-6 '>
      
      <h2 className='text-xl font-semibold  mt-5'>Your SkillShikshya Journey</h2>
      <h1 className='lg:text-3xl mt-5 font-bold flex '><span className='text-teal-500'>Step </span>In.
      <span className='text-teal-700'>Skill &nbsp;</span>Up.
      <span className='text-teal-700 flex'>Stand &nbsp;</span>Out.<img src={rocket} className='w-[50px]'/></h1>

      <div className='grid lg:grid-cols-2 grid-cols-1 lg:gap-y-7 gap-y-5 gap-x-7 mt-11'>
        {
          card.map((card , id )=>(
            <Childcard key={id} {...card}/>
            
          ))
        }

      </div>
    </div>
    
  )
}

export default Parentcard