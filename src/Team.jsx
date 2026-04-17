import React from 'react'
import { easeOut, motion } from "motion/react"

const Team = () => {
  return (
    <div className='pb-20'>
      <div className='pt-10 justify-items-center'>
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ ease: easeOut, duration: 0.6, delay: 0.5 }} className='text-5xl max-sm:text-3xl pt-10'>Meet the teamz
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ ease: easeOut, duration: 0.6, delay: 0.5 }} className='text-gray-600 items-center max-sm:text-sm max-sm:pl-10 w-130 max-sm:pr-10 max-sm:w-full text-center p-6'>A passionate team of digital experts dedicated to your brands success.


        </motion.p>
      </div>
      <section className='flex pt-10 w-230 max-lg:w-full  max-sm:pr-0 max-sm:gap-2 max-sm:pl-0 flex-wrap justify-center pr-10 pl-10 gap-5 justify-self-center'>
<motion.div
    initial={{opacity:0,y:20}}
    whileInView={{opacity:1,y:0 }}
    transition={{ease:easeOut, duration:0.5, delay:0.5}}          className='pl-5 max-sm:pl-0
    shadow-[0_4px_20px_4px_rgba(0,0,0,0.1)] shadow-gray-200transition ease-in-out duration-300 hover:scale-105 w-60 items-center justify-left rounded-2xl border-gray-200 h-20 border flex max-sm:h-40 gap-2 max-sm:justify-center max-sm:w-40 max-sm:flex-col'>
          <img className='w-12 h-12 mr-5 max-sm:mr-0 rounded-full' src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200zzz" alt="" />
          <div className='text-center'>
            <h1 className='text-sm text-center text-gray-700'>Haley Carter</h1>
            <h2 className=' text-gray-600 text-center text-xs'>CEO & founder</h2>
          </div>
        </motion.div>
 <motion.div 
     initial={{opacity:0,y:20}}
        whileInView={{opacity:1,y:0 }}
        transition={{ease:easeOut, duration:0.5, delay:0.6}}
        viewport={{once:true}}         className='pl-5 max-sm:pl-0 shadow-[0_4px_20px_4px_rgba(0,0,0,0.1)] shadow-gray-200transition ease-in-out duration-300 hover:scale-105 w-60 items-center justify-left rounded-2xl border-gray-200 h-20 border flex max-sm:h-40 gap-2 max-sm:justify-center max-sm:w-40 max-sm:flex-col'>
          <img className='w-12 h-12 mr-5 max-sm:mr-0 rounded-full' src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200" alt="" />
          <div>
            <h1 className='text-sm text-center text-gray-700'>James Walker</h1>
            <h2 className=' text-gray-600 text-center text-xs'>Ads manager</h2>
          </div>
        </motion.div>
 
 <motion.div 
     initial={{opacity:0,y:20}}
        whileInView={{opacity:1,y:0 }}
        transition={{ease:easeOut, duration:0.5, delay:0.7}}
        viewport={{once:true}}         className='pl-5 max-sm:pl-0 shadow-[0_4px_20px_4px_rgba(0,0,0,0.1)] shadow-gray-200transition ease-in-out duration-300 hover:scale-105 w-60 items-center justify-left rounded-2xl border-gray-200 h-20 border flex max-sm:h-40 gap-2 max-sm:justify-center max-sm:w-40 max-sm:flex-col'>
          <img className='w-12 h-12 mr-5 max-sm:mr-0 rounded-full' src="https://randomuser.me/api/portraits/women/11.jpg" alt="" />
          <div>
            <h1 className='text-sm text-center text-gray-700'>Emily Parker
            </h1>
            <h2 className=' text-gray-600 text-center text-xs'>Content marketer

            </h2>
          </div>
        </motion.div>
 <motion.div 
     initial={{opacity:0,y:20}}
        whileInView={{opacity:1,y:0 }}
        transition={{ease:easeOut, duration:0.5, delay:0.8}}
        viewport={{once:true}}         className='pl-5 max-sm:pl-0 shadow-[0_4px_20px_4px_rgba(0,0,0,0.1)] shadow-gray-200transition ease-in-out duration-300 hover:scale-105 w-60 items-center justify-left rounded-2xl border-gray-200 h-20 border flex max-sm:h-40 gap-2 max-sm:justify-center max-sm:w-40 max-sm:flex-col'>
          <img className='w-12 h-12 mr-5 max-sm:mr-0 rounded-full' src="https://randomuser.me/api/portraits/men/9.jpg" alt="" />
          <div>
            <h1 className='text-sm text-center text-gray-700'>Ryan Mitchell
            </h1>
            <h2 className=' text-gray-600 text-center text-xs'>Content Writer

            </h2>
          </div>
        </motion.div>
 <motion.div 
     initial={{opacity:0,y:20}}
        whileInView={{opacity:1,y:0 }}
        transition={{ease:easeOut, duration:0.5, delay:0.9}}
        viewport={{once:true}}         className='pl-5 max-sm:pl-0 shadow-[0_4px_20px_4px_rgba(0,0,0,0.1)] shadow-gray-200transition ease-in-out duration-300 hover:scale-105 w-60 items-center justify-left rounded-2xl border-gray-200 h-20 border flex max-sm:h-40 gap-2 max-sm:justify-center max-sm:w-40 max-sm:flex-col'>
          <img className='w-12 h-12 mr-5 max-sm:mr-0 rounded-full' src="https://randomuser.me/api/portraits/women/12.jpg" alt="" />
          <div>
            <h1 className='text-sm text-center text-gray-700'>Megan Brooks
            </h1>
            <h2 className=' text-gray-600 text-center text-xs'>Performance manager

            </h2>
          </div>
        </motion.div>
 {/* <motion.div 
     initial={{opacity:0,y:20}}
        whileInView={{opacity:1,y:0 }}
        transition={{ease:easeOut, duration:0.5, delay:8}}
        viewport={{once:true}}         className='pl-5 max-sm:pl-0 shadow-[0_4px_20px_4px_rgba(0,0,0,0.1)] shadow-gray-200transition ease-in-out duration-300 hover:scale-105 w-60 items-center justify-left rounded-2xl border-gray-200 h-20 border flex max-sm:h-40 gap-2 max-sm:justify-center max-sm:w-40 max-sm:flex-col'>
          <img className='w-12 h-12 mr-5 max-sm:mr-0 rounded-full' src="https://randomuser.me/api/portraits/men/9.jpg" alt="" />
          <div>
            <h1 className='text-sm text-center text-gray-700'>Ryan Mitchell</h1>
            <h2 className=' text-gray-600 text-center text-xs'>Content writer</h2>
          </div>
        </motion.div>
 <motion.div 
     initial={{opacity:0,y:20}}
        whileInView={{opacity:1,y:0 }}
        transition={{ease:easeOut, duration:0.5, delay:9}}
        viewport={{once:true}}        className='pl-5 max-sm:pl-0 shadow-[0_4px_20px_4px_rgba(0,0,0,0.1)] shadow-gray-200transition ease-in-out duration-300 hover:scale-105 w-60 items-center justify-left rounded-2xl border-gray-200 h-20 border flex max-sm:h-40 gap-2 max-sm:justify-center max-sm:w-40 max-sm:flex-col'>
          <img className='w-12 h-12 mr-5 max-sm:mr-0 rounded-full' src="https://randomuser.me/api/portraits/women/12.jpg" alt="" />
          <div>
            <h1 className='text-sm text-center text-gray-700'>Megan Brooks</h1>
            <h2 className=' text-gray-600 text-center text-xs'>Performance manager</h2>
          </div>
        </motion.div> */}
 <motion.div 
     initial={{opacity:0,y:20}}
        whileInView={{opacity:1,y:0 }}
        transition={{ease:easeOut, duration:0.5, delay:1}}
        viewport={{once:true}}         className='pl-5 max-sm:pl-0 shadow-[0_4px_20px_4px_rgba(0,0,0,0.1)] shadow-gray-200 transition ease-in-out duration-300 hover:scale-105 w-60 items-center justify-left rounded-2xl border-gray-200 h-20 border flex max-sm:h-40 gap-2 max-sm:justify-center max-sm:w-40 max-sm:flex-col'>
          <img className='w-12 h-12 mr-5 max-sm:mr-0 rounded-full' src="https://randomuser.me/api/portraits/women/14.jpg" alt="" />
          <div>
            <h1 className='text-sm text-center text-gray-700'>Amber Foster</h1>
            <h2 className=' text-gray-600 text-center text-xs'>Senior writer

            </h2>
          </div>
        </motion.div>

      </section>
    </div>
  )
}

export default Team
