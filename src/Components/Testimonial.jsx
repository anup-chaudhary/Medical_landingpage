import React from "react";
import { BsStars } from "react-icons/bs";
import cardiopic from "../assets/cardioimg.png";
import { motion } from "motion/react";

const Testimonial = () => {

    const parent = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: 0.3,
                delayChildren: 0.3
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
        <div className="w-full py-10">
            <div className="max-w-7xl mx-auto px-4">

                {/* Header */}
                <div className="flex flex-col sm:flex-row justify-between items-center mb-10 gap-6">
                    <div className="text-center sm:text-left">
                        <p className="text-blue-600 text-lg font-semibold">Testimonial</p>
                        <h1 className="text-xl sm:text-2xl lg:text-4xl font-semibold capitalize">
                            What our clients say about us
                        </h1>
                    </div>
                    <BsStars className="text-blue-600" size={40} />
                </div>


                <div className="relative flex flex-col items-center">

                    <div className="relative flex justify-center items-center mb-10 lg:mb-0">

                        <div className="bg-blue-200  rounded-full">
                            <img
                                src={cardiopic}
                                alt="doctor"
                                className="relative z-10 w-60 sm:w-72 lg:w-[400px]"
                            />
                        </div>



                    </div>

                    <motion.div
                        variants={parent}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                        className="w-full flex flex-col gap-4 lg:block"
                    >

                        <motion.div
                            variants={childVariant}
                            className="bg-white p-4 rounded-xl shadow-lg shadow-blue-200 max-w-md mx-auto 
                            lg:absolute lg:top-0 lg:left-0"
                        >
                            <p className="text-lg text-gray-600">
                                The quality of healthcare services generally meets acceptable standards.
                            </p>
                            <h3 className="mt-2 text-xl font-semibold text-blue-600">
                                Wade Warren
                            </h3>
                        </motion.div>

                        <motion.div
                            variants={childVariant}
                            className="bg-white p-4 rounded-xl shadow-lg shadow-blue-200 max-w-md mx-auto 
                            lg:absolute lg:top-0 lg:-right-8"
                        >
                            <p className="text-lg text-gray-600">
                                However, there are still challenges related to wait times in healthcare facilities.
                            </p>
                            <h3 className="mt-2 text-xl font-semibold text-blue-600">
                                Dianne Russell
                            </h3>
                        </motion.div>

                        <motion.div
                            variants={childVariant}
                            className="bg-white p-4 rounded-xl shadow-lg shadow-blue-200 max-w-md mx-auto 
                            lg:absolute lg:bottom-0 lg:left-4"
                        >
                            <p className="text-lg text-gray-600">
                                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.
                            </p>
                            <h3 className="mt-2 text-xl font-semibold text-blue-600">
                                Eleanor Pena
                            </h3>
                        </motion.div>

                        <motion.div
                            variants={childVariant}
                            className="bg-white p-4 rounded-xl shadow-lg shadow-blue-200 max-w-md mx-auto 
                            lg:absolute lg:bottom-0 lg:-right-8"
                        >
                            <p className="text-lg text-gray-600">
                                Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt.
                            </p>
                            <h3 className="mt-2 text-xl font-semibold text-blue-600">
                                Jane Cooper
                            </h3>
                        </motion.div>

                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Testimonial;