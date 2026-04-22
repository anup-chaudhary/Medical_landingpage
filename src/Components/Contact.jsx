import React from 'react'
import Dentaldoc from '../assets/Dantal.png'
import Medicdoc from '../assets/Medicine.png';
import Nerurodoc from '../assets/Neurology.png';
import Orthodoc from "../assets/Orthopedic.png";
import { motion } from 'motion/react'

const Contact = (props) => {
    const specialist = [{ name: "Dr.Jenny Wilson", picture: Dentaldoc, role: "Dental Specialist", bg: "#9B8EC7" },
    { name: "Dr.Wade Warren", picture: Medicdoc, role: "Medicine Specialist", bg: "#BDA6CE" },
    { name: "Dr.Cody Fisher", picture: Orthodoc, role: "Orthopedic Specialist", bg: "#D2C4B4" }, {
        name: "Dr.Albert Flores", picture: Nerurodoc,
        role: "Neurology Specialist", bg: "#B4D3D9"
    }]

    const parent = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.2
            }
        }
    };

    const childVariant = {
        hidden: { opacity: 0, y: 50 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, ease: "easeOut" }
        }
    };
    return (
        <>
            <div className='max-w-full'>
                <div className='max-w-7xl mx-auto space-y-6 p-4'>
                    <motion.h1 {...props.value} className='text-xl text-center sm:text-2xl lg:text-4xl font-semibold'>Our Medical Specialists</motion.h1>
                    <motion.div variants={parent} initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }} className={`grid sm:grid-cols-4 gap-4  `}>
                        {specialist.map((item, index) => (
                            <motion.div whileHover={{ scale: 1.1 }} style={{ backgroundColor: item.bg }} className='shadow-lg   hover:shadow-xl rounded-lg p-3 sm:p-4 lg:p-6 hover:shadow-[#91D06C] transition duration-300  '>
                                <div key={index} className={`flex justify-center flex-col gap  items-center `} >
                                    <motion.img variants={childVariant} loading='lazy' className='w-full  rounded-full object-cover' src={item.picture} alt="" />
                                    <motion.h1 variants={childVariant} className='text-xl font-semibold'>{item.name}</motion.h1>
                                    <motion.p variants={childVariant} className='text-base sm:text-sm lg:text-lg'>{item.role}</motion.p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>

                    <section className='bg-linear-to-r/srgb rounded-lg from-indigo-500/40 to-teal-700 text-white  p-4 sm:p-6 lg:p-8'>
                        <div className='flex justify-center p-4  '>
                            <div className='flex flex-col  gap-4 items-center justify-center'>
                                <p className='text-base capitalize sm:text-xs font-semibold  lg:text-lg'>get free consultation</p>
                                <h1 className='text-xl  text-center leading-relaxed sm:text-2xl lg:text-4xl'> Looking for A Doctor to <br /> get your services </h1>
                                <button className='bg-[#4C8CE4] text-white text-base w-fit sm:text-lg cursor-pointer duration-300 transition hover:bg-[#406093] lg:text-xl capitalize p-4 rounded-lg'>get started</button>
                            </div>
                        </div>
                    </section>
                </div>
            </div >


        </>
    )
}

export default Contact