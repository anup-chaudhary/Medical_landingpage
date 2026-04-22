import React from 'react'
import { FaHospitalUser } from "react-icons/fa6";
import { BsTelephoneInboundFill } from "react-icons/bs";
import { FaMailBulk } from "react-icons/fa";

const Footer = () => {
    return (
        <div className='w-full bg-linear-to-r from-blue-400 to-purple-300 px-4 py-8'>

            <div className='max-w-7xl mx-auto grid gap-6 
                            grid-cols-1 
                            sm:grid-cols-2 
                            lg:grid-cols-4'>

                <div className='bg-white/10 backdrop-blur-md shadow-lg rounded-xl p-5 space-y-4'>

                    <div className='flex items-center gap-3'>
                        <div className='bg-green-600 p-3 rounded-full'>
                            <FaHospitalUser size={25} color='white' />
                        </div>
                        <p className='text-lg font-semibold'>Medico</p>
                    </div>

                    <p className='text-lg leading-relaxed'>
                        Filter out the noise and nurture your inbox with advice that’s inclusive and rooted in medical care.
                    </p>

                    <div className='flex items-center gap-3 text-lg'>
                        <div className='bg-[#4C8CE4] p-3 rounded-xl '>
                            <BsTelephoneInboundFill size={20} color='white' />
                        </div>                        <span>+977-12345678</span>
                    </div>

                    <div className='flex items-center gap-3 text-lg'>
                        <div className='bg-[#4C8CE4] p-3 rounded-xl'>
                            <FaMailBulk size={20} color='white' />
                        </div>
                        <span>abc@gmail.com</span>
                    </div>
                </div>

                {/* 🔹 Column 2 */}
                <div className='bg-white/10 backdrop-blur-md shadow-lg rounded-xl p-5 space-y-3'>
                    <h2 className='text-xl font-semibold'>Links</h2>
                    <ul className='space-y-3 text-sm'>
                        <li className='hover:text-white text-lg cursor-pointer'>How it works</li>
                        <li className='hover:text-white text-lg cursor-pointer'>Apartments</li>
                        <li className='hover:text-white text-lg cursor-pointer'>Privacy Policy</li>
                        <li className='hover:text-white text-lg cursor-pointer'>Contact</li>
                    </ul>
                </div>


                <div className='bg-white/10 backdrop-blur-md shadow-lg rounded-xl p-5 space-y-3'>
                    <h2 className='text-xl font-semibold'>Departments</h2>
                    <ul className='space-y-2 text-sm'>
                        <li className='text-lg'>About Us</li>
                        <li className='text-lg'>Cardiology</li>
                        <li className='text-lg'>Neurology</li>
                        <li className='text-lg'>Orthopedics</li>
                        <li className='text-lg'>Emergency</li>
                    </ul>
                </div>

                <div className='bg-white/10 backdrop-blur-md shadow-lg rounded-xl p-5 space-y-3'>
                    <h2 className='text-lg font-semibold'>Opening Hours</h2>

                    <div className='space-y-2 text-lg'>
                        <div className='flex justify-between'>
                            <span>Mon - Fri</span>
                            <span>9AM - 5PM</span>
                        </div>
                        <div className='flex justify-between'>
                            <span>Saturday</span>
                            <span>10AM - 4PM</span>
                        </div>
                        <div className='flex justify-between'>
                            <span>Sunday</span>
                            <span className='text-red-500'>Emergency</span>
                        </div>
                    </div>
                </div>

            </div>


            <div className='text-center text-sm mt-8 border-t-3 border-white pt-4'>
                <p className='text-lg'> {new Date().getFullYear()} All rights reserved.</p>
            </div>
        </div>
    )
}

export default Footer;