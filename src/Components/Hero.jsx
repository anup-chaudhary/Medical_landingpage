import React from 'react'
import heroimg from '../assets/herosection.png'
import { motion } from 'motion/react';
import cardidoc from '../assets/doc1.png';
import othodoc from '../assets/doc3.png';
import gynodoc from '../assets/doc2.png';
import Navigation from './Navigation';

const Hero = () => {
    const consultants = [
        { name: 'Dr. Lasllie Alexander', picture: cardidoc, role: "Cardiologist Specialist" },
        { name: "Dr. Cody Fisher", picture: othodoc, role: "Orthopedic Specialist" },
        { name: "Dr. Flayd Mliee", picture: gynodoc, role: "Gynecologist Specialist" }
    ];

    const container = {
        hidden: {},
        show: {
            transition: {
                staggerChildren: 0.25,
                delayChildren: 0.2,
            },
        },
    };

    const item = {
        hidden: { opacity: 0, y: 40, scale: 0.95, filter: "blur(6px)" },
        show: {
            opacity: 1,
            y: 0,
            scale: 1,
            filter: "blur(0px)",
            transition: {
                duration: 0.6,
                ease: [0.22, 1, 0.56, 1]
            },
        },
    };


    return (
        <div className='w-full min-h-[120vh] bg-[#406093] flex items-center'>

            <div className='max-w-7xl mx-auto  w-full px-4 sm:px-6 lg:px-8 py-10'>

                <div className='grid md:grid-cols-2 gap-12 items-start'>

                    {/* LEFT CONTENT */}
                    <motion.div
                        variants={container}
                        initial="hidden"
                        animate="show"
                        className="space-y-5 text-white text-center md:text-left"
                    >
                        <motion.h1
                            variants={item}
                            className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-snug"
                        >
                            Your journey to better{" "}
                            <span className="text-yellow-400">health</span> starts <br />
                            here
                        </motion.h1>

                        <motion.p
                            variants={item}
                            className="text-base sm:text-lg lg:text-xl text-gray-200"
                        >
                            At Healthline, we set high standards of quality, research, and
                            transparency for what we share, ensuring you have access to nothing but
                            the best.
                        </motion.p>

                        <motion.button
                            variants={item}
                            whileHover={{ scale: 1.08, y: -3 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-[#4C8CE4] hover:bg-blue-300 hover:text-black transition px-5 py-3 rounded-lg text-sm sm:text-base lg:text-lg capitalize shadow-lg"
                        >
                            meet our specialist
                        </motion.button>
                    </motion.div>

                    {/* RIGHT IMAGE SECTION */}
                    <div className="flex justify-center relative">

                        <div className="relative w-60 sm:w-72 md:w-96 aspect-square">

                            {/* Avatar */}
                            <div className="w-full h-full rounded-full overflow-hidden border-4 border-blue-100">
                                <img
                                    loading="lazy"
                                    className="w-full h-full object-cover"
                                    src={heroimg}
                                    alt="Hero"
                                />
                            </div>


                            <motion.div
                                initial={{ opacity: 0, y: 60 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                                className="absolute top-2 sm:top-1/4 right-0 sm:-right-10"
                            >
                                <div className="flex items-center gap-2 bg-[#4C8CE4] text-white text-xs sm:text-sm px-3 py-1.5 rounded-lg shadow-lg">
                                    <span>🚨</span>
                                    <span>Regular Checkup</span>
                                </div>
                            </motion.div>


                            <motion.div
                                initial={{ opacity: 0, y: 80 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.6 }}
                                className='absolute 
                                    -bottom-20 sm:-bottom-50 
                                    left-1/2  -translate-x-1/2  
                                    md:left-auto  md:translate-x-0  
                                    w-64 sm:w-72'
                            >
                                <div className='bg-white p-3 sm:p-4 rounded-xl shadow-lg'>
                                    <h2 className='text-base sm:text-lg font-semibold mb-2 capitalize'>
                                        meet our doctors
                                    </h2>

                                    <div className='space-y-2 sm:space-y-3'>
                                        {consultants.map((item, index) => (
                                            <div key={index} className='flex items-center gap-2 sm:gap-3'>
                                                <div className='bg-blue-400 rounded-full p-1.5 sm:p-2'>
                                                    <img
                                                        className='h-10 w-10 sm:h-12 sm:w-12 object-contain'
                                                        src={item.picture}
                                                        alt={item.name}
                                                    />
                                                </div>

                                                <div>
                                                    <h3 className='text-xs sm:text-sm font-semibold'>{item.name}</h3>
                                                    <p className='text-[10px] sm:text-xs text-gray-600'>{item.role}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>

                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default Hero;