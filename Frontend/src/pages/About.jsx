import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

function About() {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'}text2={'US'}></Title>
      </div>
      <div className='my-10 flex flex-col md:flex-row gap-16' > 
        <img className='w-full md:max-w-[450px]' src={assets.about_img}alt='' />
         <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
             <p>Forever was out of a passion for innvation and a desire to revolution the way of people shop on;ine.our journey began with a simple idea: to proved a platform where customer can easily discover,explore and purchase a wide range of products from the comfort of their homes.</p>
             <p>Since our inception,we've worked tirelessly to curate a divese to revolutionize the way people shop online. our journey began with a simple idea: to provide a platform where customers can easily discover,explore,and purchase a wide range of products from the comfort of their homes.</p>
             <b className='text-gray-800'> Our Mission </b>
             <p>our mission at Forever is to empower customers with choice,convenience, and comfidence.We're dedicated to providing a seamless shopping experience that exceeds expectation,from browsing and ordering to delivery and beyond</p>
         </div>
      </div>

      <div className='text-4xl py-4'>
        <Title text1={'WHY'}text2={'CHOOSE US'}/>
      </div>
      <div className='flex flex-col md:flex-row text-sm mb-20' >
       <div className='border px-10 md:px-16 py-8 sm:py-20 flex-col gap-5' >
         <b>Quality Assurance:</b>
         <p className='text-gray-600' >We meticulously select and vet each product to ensure it meets our stringent</p>
       </div>
       <div className='border px-10 md:px-16 py-8 sm:py-20 flex-col gap-5' >
         <b>Convenience:</b>
         <p className='text-gray-600'>We meticulously select and vet each product to ensure it meets our stringent</p>
       </div>
       <div className='border px-10 md:px-16 py-8 sm:py-20 flex-col gap-5' >
         <b>Exceptional Customer Service:</b>
         <p className='text-gray-600'>We meticulously select and vet each product to ensure it meets our stringent</p>
      </div>
      </div>
      <NewsletterBox/>
    </div>
  )
}

export default About
