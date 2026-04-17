import React, { useState } from 'react'
import { easeOut, motion } from "motion/react"


const Details = () => {
    
  return (
    <motion.div
    initial={{opacity:0,y:50}}
    whileInView={{opacity:1,y:0 }}
    transition={{ease:easeOut, duration:0.6, delay:0.5}}
    viewport={{once:true}}
    className='items-center'>
      <div className='flex blur-3xl h-full  bg-amber-50 max-xl:justify-self-start justify-self-center max-sm:mt-80 absolute mt-100'>
      <div className=' absolute  w-150 h-80 pb-0 max-sm:w-70 max-sm:h-40 rounded-full bg-indigo-200'></div>
      <div className=' absolute ml-70 w-90 h-100 pb-0 max-sm:w-full max-sm:h-50 rounded-full bg-blue-100'></div>
     </div>
      <div className='w-full relative z-0 h-full  backdrop-blur-3xl'>

<div className='justify-items-center'>
    <div className=' z-10 relative pt-50'>
        <div className='flex p-2 border-gray-300 rounded-full items-center border'>
            <img className='w-20' src="https://agency4ai.in/assets/group_profile-B4SEylet.png" alt="" />
      <h4 className='font-light'>Trusted by 10k+ people</h4>
        </div>
      </div>
      
      <h1 className=' z-10 relative text-center max-xl:text-6xl max-xl:w-250 max-lg:w-175 max-md:pr-10 max-md:pl-10 max-md:w-130 max-sm:text-3xl max-sm:w-100 max-sm:pl-2 max-sm:w-full max-sm:pr-2 max-lg:text-4xl text-gray-700 w-full 2xl:w-350 pl-35 pr-35 pt-7 font-stretch-105% text-8xl'>Turning imagination into <span className=' bg-linear-to-r from-blue-700 to-blue-400 text-clip bg-clip-text text-transparent '>digital</span> impact.</h1>
      
      <h3 className='text-gray-500 w-2xl max-md:w-full max-md:pl-10 max-md:pr-10 max-sm:text-sm  text-center p-5 text-lg'>Creating meaningful connections and turning big ideas into interactive digital experiences.</h3>
      <div>
        <img className='w-6xl p-5 pb-25 ' src="https://agency4ai.in/assets/hero_img-ySDs5NA2.png" alt="" />
      </div>
</div>



      </div>
    </motion.div>
  )
}

export default Details
