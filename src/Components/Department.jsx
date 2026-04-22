import React from 'react';
import { TbDental } from "react-icons/tb";
import { GiRobotLeg, GiMedicines } from "react-icons/gi";
import { FaHeartbeat } from "react-icons/fa";
import { motion } from 'motion/react'
const Department = (props) => {

    const features = [
        {
            title: "Dental care",
            icon: TbDental,
            text: "Prevention, Hygiene, Cleaning, Whitening, Checkup, Filling, Extraction, Braces, Implants, Crowns, Veneers, Root canal, Fluoride, Sealants."
        },
        {
            title: "Orthopedic",
            icon: GiRobotLeg,
            text: "Orthopedic services include bones, joints, muscles, surgery, therapy, recovery, rehabilitation, strength, mobility"
        },
        {
            title: "Diabetes center",
            icon: FaHeartbeat,
            text: "Diabetes center provides diagnosis, treatment, education, monitoring, counseling, prevention, nutrition, suppor"
        },
        {
            title: "Medicine",
            icon: GiMedicines,
            text: "Hospital medicine includes diagnosis, treatment, prescription, consultation, prevention, monitoring, emergency"
        }
    ];

    return (
        <>

            <div className='max-w-full '>
                <div className='max-w-7xl mx-auto p-4 sm:p-6 lg:p-8'>

                    <motion.h1 {...props.value} className='text-xl sm:text-2xl lg:text-3xl text-center font-semibold capitalize'>
                        Our Department
                    </motion.h1>

                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6'>
                        {features.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    key={index}
                                    className='group p-5  rounded-xl shadow-lg shadow-blue-200 hover:shadow-xl hover:bg-[#4C8CE4] transition duration-300'
                                >
                                    <div className='flex flex-col justify-center gap-4'>

                                        <Icon
                                            size={70}
                                            className="rounded-full bg-blue-200 p-3 text-[#406093] group-hover:bg-white group-hover:text-blue-500 transition duration-300"
                                        />

                                        <h2 className='text-lg lg:text-xl font-semibold group-hover:text-white'>
                                            {item.title}
                                        </h2>

                                        <p className='text-sm lg:text-base leading-relaxed group-hover:text-white'>
                                            {item.text}
                                        </p>

                                    </div>
                                </div>
                            );
                        })}
                    </div>

                </div>
            </div>
        </>
    );
};

export default Department;