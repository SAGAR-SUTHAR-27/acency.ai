import { easeOut, motion } from "motion/react"
import { useState } from "react";


const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
≈

  return (
    
    <motion.div 
    initial={{opacity:0, y:-50}}
    animate={{opacity:1, y:0}}
    transition={{ease:easeOut, duration:0.6}}


    className='fixed z-10 w-full'>
        <div className='flex p-4 backdrop-blur-lg justify-evenly max-md:justify-between'>
      <div className=' content-center max-md:w-35 w-50'>
        <img src='https://agency4ai.in/assets/logo-CpnJpnzw.svg' alt="" />
      </div>
      <div className='flex max-md:hidden text-gray-700 gap-5 items-center'>
        <a className=' underline-offset-4 hover:underline hover:pb-0.5' href="#">Home</a>
      <a className=' underline-offset-4 hover:underline hover:pb-0.5' 
      href="#cards">Service</a>
      <a className=' underline-offset-4 hover:underline hover:pb-0.5' href="#work">Our Work</a>
      <a className=' underline-offset-4 hover:underline hover:pb-0.5' href="#contact">Contact Us</a>
      </div>
      <div className='flex gap-4 '>
        
        <button
          className="md:hidden flex flex-col gap-1"
          onClick={() => setIsOpen(true)}
        >
          <img width={30} src="data:image/svg+xml,%3csvg%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='SVGRepo_bgCarrier'%20stroke-width='0'%3e%3c/g%3e%3cg%20id='SVGRepo_tracerCarrier'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3c/g%3e%3cg%20id='SVGRepo_iconCarrier'%3e%3cg%20id='Menu%20/%20Menu_Alt_02'%3e%3cpath%20id='Vector'%20d='M11%2017H19M5%2012H19M11%207H19'%20stroke='%23000000'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3c/path%3e%3c/g%3e%3c/g%3e%3c/svg%3e" alt="" />
        </button>
         <div
        className={`fixed inset-0 bg-black/50 transition-opacity duration-300 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setIsOpen(false)}
      />

      {/* RIGHT Sidebar */}
      <div
        className={`fixed top-0 right-0 h-screen w-64 bg-indigo-600 shadow-lg transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-5 pb-10 flex justify-between items-center">
          <h2 className="text-lg text-white font-semibold">Menu</h2>
          <button className="w-5" onClick={() => setIsOpen(false)}>
            <img src="data:image/svg+xml,%3csvg%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='SVGRepo_bgCarrier'%20stroke-width='0'%3e%3c/g%3e%3cg%20id='SVGRepo_tracerCarrier'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3c/g%3e%3cg%20id='SVGRepo_iconCarrier'%3e%3cg%20id='Menu%20/%20Close_LG'%3e%3cpath%20id='Vector'%20d='M21%2021L12%2012M12%2012L3%203M12%2012L21.0001%203M12%2012L3%2021.0001'%20stroke='%23ffffff'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'%3e%3c/path%3e%3c/g%3e%3c/g%3e%3c/svg%3e" alt="" />
          </button>
        </div>
<div className=' flex flex-col text-white gap-5 items-center'>
        <a className=' underline-offset-4 hover:underline hover:pb-0.5' href="#">Home</a>
      <a className=' underline-offset-4 hover:underline hover:pb-0.5' 
      href="#cards">Service</a>
      <a className=' underline-offset-4 hover:underline hover:pb-0.5' href="#work">Our Work</a>
      <a className=' underline-offset-4 hover:underline hover:pb-0.5' href="#contact">Contact Us</a>
      </div>
       
      </div>
<button className=' hover:scale-103 max-md:hidden transition duration-300 ease-in-out bg-indigo-600 rounded-full w-35 text-sm text-white h-10'>Connect ➔</button>      </div>
    </div>
    </motion.div>
  )
}

export default Navbar
