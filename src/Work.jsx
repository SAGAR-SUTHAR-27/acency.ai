import React from 'react'
import { easeOut, motion } from "motion/react"

const Work = () => {
  return (
    <div 
    className='pt-10 justify-items-center'id='work'>
<motion.h1
    initial={{opacity:0,y:50}}
    whileInView={{opacity:1,y:0 }}
    transition={{ease:easeOut, duration:0.6, delay:0.5}}
    viewport={{once:true}}  className='text-5xl max-sm:text-3xl pt-10'>Our latest work
</motion.h1>
<motion.p
    initial={{opacity:0,y:50}}
    whileInView={{opacity:1,y:0 }}
    transition={{ease:easeOut, duration:0.6, delay:0.5}}
    viewport={{once:true}}className='text-gray-600 items-center max-sm:text-sm w-130 max-sm:text-sm max-sm:pl-10 w-130 max-sm:pr-10 max-sm:w-full text-center p-6'>From strategy to execution, we craft digital solutions that move your business forward.
</motion.p>
<section className='flex p-10 text-center justify-center  gap-6 flex-wrap'>
<motion.div
    initial={{opacity:0,y:50}}
    whileInView={{opacity:1,y:0 }}
    transition={{ease:easeOut, duration:0.6, delay:0.5}}     className='hover:scale-103 transition duration-300 max-sm:justify-items-center ease-in-out'>
        <img className='w-80 rounded-2xl' src="https://agency4ai.in/assets/work_mobile_app-C3Sz8-bL.png" alt="" />
        <h1 className='text-gray-700 pt-3 pb-2 max-sm:text-base text-lg'>Mobile app marketing
</h1>
<p className='text-gray-400 max-sm:text-sm max-sm:w-full max-sm:flex-wrap max-sm:text-center text-center pl-3 pr-3 w-80'>We turn bold ideas into powerful digital solutions that connect, engage...

</p>
    </motion.div>
<motion.div
    initial={{opacity:0,y:50}}
    whileInView={{opacity:1,y:0 }}
    transition={{ease:easeOut, duration:0.6, delay:0.6}}     className='hover:scale-103 transition duration-300 max-sm:justify-items-center ease-in-out'>
        <img className='w-80 rounded-2xl'
         src="https://agency4ai.in/assets/work_dashboard_management-B95Y9g_p.png" alt="" />
        <h1 className='text-gray-700 pt-3 pb-2 max-sm:text-base text-lg'>Dashboard management

</h1>
<p className='text-gray-400 max-sm:text-sm max-sm:w-full max-sm:flex-wrap text-center pl-3 pr-3 w-80'>We help you execute your plan and deliver results.



</p>
    </motion.div>
<motion.div
    initial={{opacity:0,y:50}}
    whileInView={{opacity:1,y:0 }}
    transition={{ease:easeOut, duration:0.6, delay:0.7}}     className='hover:scale-103 transition duration-300 max-sm:justify-items-center ease-in-out'>
        <img className='w-80 rounded-2xl' src="https://agency4ai.in/assets/work_fitness_app-DbcNwP80.png" alt="" />
        <h1 className='text-gray-700 pt-3 pb-2 max-sm:text-base text-lg'>Fitness app promotion

</h1>
<p className='text-gray-400 max-sm:text-sm max-sm:w-full max-sm:flex-wrap text-center pl-3 pr-3 w-80'>We help you create a marketing strategy that drives results.
</p>
    </motion.div>
</section>
    </div>
  )
}

export default Work
