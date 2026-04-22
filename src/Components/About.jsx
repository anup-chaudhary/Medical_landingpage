import React, { useState } from 'react';
import { motion } from 'motion/react';
import docpic from '../assets/docabt.png';

const About = () => {
    const [updateText, setUpdateText] = useState(false);

    const text = `Medico delivers fast, reliable healthcare through subscription packages designed for modern lifestyles. Patients gain access to certified general practitioners and specialists, 
Our platform supports online prescriptions, ensuring quick approval and seamless medicine delivery straight to your door. Integrated diagnostic tests are also available, making it easy to manage consultations, prescriptions, and testing in one place.

By combining speed, convenience, and trusted medical expertise, Medico reduces waiting times and simplifies healthcare access. Whether you need routine advice, urgent support, or ongoing treatment, our services are built to provide care that is efficient, accessible, and dependable.`;

    const shortText = text.slice(0, 200) + "...";

    const fadeUp = {
        initial: { opacity: 0, y: 50 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { amount: 0.3, once: true },
        transition: { duration: 0.5, ease: "linear" }
    };

    return (
        <div className="max-w-full">
            <div className="max-w-7xl mx-auto">
                <div className="grid sm:grid-cols-2 gap-6 p-4">

                    {/* Image Section */}
                    <div className="shadow-sm shadow-blue-300 p-4 sm:p-6 lg:p-8 rounded-lg">
                        <div className="flex justify-center items-center">
                            <motion.img
                                {...fadeUp}
                                src={docpic}
                                alt="Doctor"
                                loading="lazy"
                                className="w-full max-w-md object-contain"
                            />
                        </div>
                    </div>

                    {/* Content Section */}
                    <div className="shadow-sm rounded-lg shadow-blue-300">
                        <div className="flex flex-col justify-center gap-4 p-4 sm:p-6 lg:p-8">

                            <motion.p
                                {...fadeUp}
                                className="text-[#4C8CE4] font-semibold text-base sm:text-lg lg:text-xl"
                            >
                                25 years of Experiences.
                            </motion.p>

                            <motion.h1
                                {...fadeUp}
                                transition={{ ...fadeUp.transition, delay: 0.2 }}
                                className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold leading-snug capitalize"
                            >
                                we always ensure <br /> best medical treatment for your health
                            </motion.h1>

                            <motion.p
                                {...fadeUp}
                                transition={{ ...fadeUp.transition, delay: 0.4 }}
                                className="text-base sm:text-md lg:text-lg text-justify leading-relaxed"
                            >
                                {updateText ? text : shortText}
                            </motion.p>

                            <motion.button
                                {...fadeUp}
                                transition={{ type: "spring", stiffness: 120, damping: 12 }}
                                whileHover={{ scale: 1.08 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => setUpdateText(!updateText)}
                                className="w-fit bg-[#4C8CE4] hover:bg-[#406093] text-white px-5 py-3 rounded-lg text-sm sm:text-base lg:text-lg transition duration-300"
                            >
                                {updateText ? "Show less" : "More about us"}
                            </motion.button>

                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default About;