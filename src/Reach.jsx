import React, { useState } from 'react'
import { easeOut, motion } from "motion/react"



const Reach = () => {
    return (
        <div className=' justify-items-center pt-15'id='contact'>

<motion.h1
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ ease: easeOut, duration: 0.6, delay: 0.5 }}            
            className='text-5xl max-sm:text-3xl pt-10 '>Reach out to us
            </motion.h1>
<motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ ease: easeOut, duration: 0.6, delay:0.5 }}            
            className='text-gray-600 items-center max-sm:text-sm max-sm:pl-10 w-130 max-sm:pr-10 max-sm:w-full text-center p-6'>From strategy to execution, we craft digital solutions that move your business forward.
            </motion.p>

<form className='max-sm:w-full' action="">
<motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ ease: easeOut, duration: 0.6, delay: 0.7 }}                 className=' pb-30 max-sm:pl-10 max-sm:pr-10 justify-items-center pt-10'>
                    <div className= ' max-sm:w-full flex max-sm:flex-col gap-5'>
                    <div className=' text-left'>
                        <label className='max-sm:text-sm' htmlFor="name">Your name</label>
                       <div className='flex mt-2 border-gray-300 pl-3 max-sm:w-full w-80 max-md:w-70 rounded-lg border'>
                        <img className='pr-3' src="data:image/svg+xml,%3csvg%20width='18'%20height='18'%20viewBox='0%200%2018%2018'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M16.4776%2014.7658C15.5136%2013.0739%2014.0083%2011.7555%2012.204%2011.023C13.1012%2010.3501%2013.764%209.41192%2014.0984%208.34138C14.4328%207.27084%2014.4219%206.12221%2014.0673%205.0582C13.7126%203.9942%2013.0321%203.06876%2012.1223%202.41297C11.2124%201.75718%2010.1193%201.4043%208.99773%201.4043C7.87617%201.4043%206.78304%201.75718%205.87318%202.41297C4.96333%203.06876%204.28287%203.9942%203.9282%205.0582C3.57353%206.12221%203.56263%207.27084%203.89705%208.34138C4.23146%209.41192%204.89423%2010.3501%205.79148%2011.023C3.9872%2011.7555%202.4819%2013.0739%201.51788%2014.7658C1.45815%2014.8618%201.41834%2014.9689%201.40081%2015.0807C1.38329%2015.1924%201.38841%2015.3065%201.41587%2015.4162C1.44334%2015.526%201.49258%2015.629%201.56068%2015.7194C1.62878%2015.8097%201.71434%2015.8854%201.81228%2015.942C1.91022%2015.9985%202.01853%2016.0349%202.13078%2016.0487C2.24304%2016.0626%202.35693%2016.0538%202.46571%2016.0228C2.57448%2015.9918%202.67591%2015.9392%202.76397%2015.8682C2.85202%2015.7972%202.9249%2015.7093%202.97827%2015.6095C4.25234%2013.4073%206.50234%2012.0939%208.99773%2012.0939C11.4931%2012.0939%2013.7431%2013.408%2015.0172%2015.6095C15.1329%2015.7955%2015.3163%2015.9293%2015.5288%2015.9824C15.7413%2016.0356%2015.9661%2016.0041%2016.1558%2015.8945C16.3454%2015.7849%2016.485%2015.6059%2016.5451%2015.3953C16.6051%2015.1846%2016.5809%2014.9589%2016.4776%2014.7658ZM5.34148%206.75016C5.34148%206.02702%205.55591%205.32012%205.95767%204.71885C6.35942%204.11759%206.93045%203.64895%207.59854%203.37222C8.26663%203.09549%209.00178%203.02308%209.71103%203.16416C10.4203%203.30524%2011.0718%203.65346%2011.5831%204.1648C12.0944%204.67613%2012.4426%205.32761%2012.5837%206.03686C12.7248%206.7461%2012.6524%207.48125%2012.3757%208.14934C12.0989%208.81743%2011.6303%209.38846%2011.029%209.79022C10.4278%2010.192%209.72087%2010.4064%208.99773%2010.4064C8.02837%2010.4053%207.09904%2010.0197%206.4136%209.33428C5.72816%208.64884%205.34259%207.71951%205.34148%206.75016Z'%20fill='%23475569'/%3e%3c/svg%3e" alt="" />
                        <input className='text-sm max-sm:text-sm border-none focus:outline-none h-10' required type="text" id='name' placeholder='Enter your name' />
                    </div>
                    </div>
                    <div className=' text-left'>
                        <label className='max-sm:text-sm' htmlFor="email">Email id</label>
                        <div className='flex mt-2 max-sm:w-full border-gray-300 pl-3 w-80 max-md:w-70 rounded-lg border'>
                        <img className='pr-3' src="data:image/svg+xml,%3csvg%20width='18'%20height='18'%20viewBox='0%200%2018%2018'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M15.75%203.09375H2.25C2.02622%203.09375%201.81161%203.18264%201.65338%203.34088C1.49514%203.49911%201.40625%203.71372%201.40625%203.9375V13.5C1.40625%2013.873%201.55441%2014.2306%201.81813%2014.4944C2.08185%2014.7581%202.43954%2014.9063%202.8125%2014.9063H15.1875C15.5605%2014.9063%2015.9181%2014.7581%2016.1819%2014.4944C16.4456%2014.2306%2016.5938%2013.873%2016.5938%2013.5V3.9375C16.5938%203.71372%2016.5049%203.49911%2016.3466%203.34088C16.1884%203.18264%2015.9738%203.09375%2015.75%203.09375ZM13.5809%204.78125L9%208.98031L4.41914%204.78125H13.5809ZM3.09375%2013.2188V5.85563L8.42977%2010.7473C8.58539%2010.89%208.78886%2010.9691%209%2010.9691C9.21114%2010.9691%209.41461%2010.89%209.57023%2010.7473L14.9062%205.85563V13.2188H3.09375Z'%20fill='%23475569'/%3e%3c/svg%3e" alt="" />
                        <input className='text-sm max-sm:text-sm border-none focus:outline-none h-10 ' type="email" id='email' required placeholder='Enter your email' />
                    </div>
                    </div>
                    </div> 
                    <section className='max-sm:w-full flex flex-col pt-5 text-left'>
                        <label className='max-sm:text-sm' htmlFor="text ">Massage</label>
                        <textarea required className='w-165 max-sm:w-full max-sm:text-sm max-md:w-145 focus:outline-none mt-2 rounded-lg p-3 text-sm border-gray-300 h-50 border' placeholder='Enter your massage' id="text"></textarea>
        <button className='mt-5 hover:scale-103 transition duration-300 ease-in-out bg-indigo-600 rounded-full w-40 text-sm text-white h-12'>Submit ➔</button>
                    </section>
                </motion.section>
</form>

        </div>
    )
}

export default Reach
