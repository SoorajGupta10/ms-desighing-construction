import React from 'react'
import { assets } from '../assets/assets'
import { motion } from 'framer-motion'
import { FaProjectDiagram, FaBuilding, FaRulerCombined, FaTools } from 'react-icons/fa'

const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 200 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className='flex flex-col items-center justify-center container mx-auto p-14 md:px-20 lg:px-32 w-full overflow-hidden'
      id='About'
    >
      <h1 className='text-2xl sm:text-4xl font-bold mb-6'>
        About <span className='underline underline-offset-4 decoration-1 font-light'>Our Brand</span>
      </h1>
      <p className='text-gray-500 max-w-150 text-center mb-12'>
        MH Designing & Construction delivers reliable, high-quality construction with modern design and trusted workmanship.
      </p>

      <div className='flex flex-col md:flex-row items-center md:text-start md:gap-20'>
        <img src={assets.brand_img} alt="" className='w-full sm:w-1/2 max-w-lg'/>

        <div className='flex flex-col items-center md:items-start mt-10 text-gray-600'>
          <div className='grid grid-cols-2 gap-6 md:gap-10 w-full 2xl:pr-28'>
            
            <div className='flex items-center gap-3'>
              <FaTools className='text-blue-600 text-3xl'/>
              <div>
                <p className='text-3xl md:text-4xl font-medium text-gray-800'>3+</p>
                <p>Years of Excellence</p>
              </div>
            </div>

            <div className='flex items-center gap-3'>
              <FaProjectDiagram className='text-blue-600 text-3xl'/>
              <div>
                <p className='text-3xl md:text-4xl font-medium text-gray-800'>15+</p>
                <p>Projects Completed</p>
              </div>
            </div>

            <div className='flex items-center gap-3'>
              <FaRulerCombined className='text-blue-600 text-3xl'/>
              <div>
                <p className='text-3xl md:text-4xl font-medium text-gray-800'>20+</p>
                <p>Mn. Sq. Ft. Delivery</p>
              </div>
            </div>

            <div className='flex items-center gap-3'>
              <FaBuilding className='text-blue-600 text-3xl'/>
              <div>
                <p className='text-3xl md:text-4xl font-medium text-gray-800'>6+</p>
                <p>Ongoing Projects</p>
              </div>
            </div>

          </div>

          <p className='my-10 max-w-lg'>
            MH Designing & Construction is a trusted name in residential and commercial construction, committed to delivering high-quality projects with precision, transparency, and professionalism. We focus on modern design and structural excellence to transform ideas into durable, aesthetically pleasing spaces.
          </p>
        </div>
      </div>
    </motion.div>
  )
}

export default About
