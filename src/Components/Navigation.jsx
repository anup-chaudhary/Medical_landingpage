import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { FaHospitalUser } from "react-icons/fa6";
import { HiMenu, HiX } from "react-icons/hi";
import { motion, AnimatePresence } from 'framer-motion';

const Navigation = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const navsection = [
        { name: 'Home', path: 'home' },
        { name: 'About', path: 'about' },
        { name: 'Department', path: 'department' },
        { name: 'Testimonial', path: 'testimonial' },
        { name: 'Contact', path: 'contact' },
    ];

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        document.body.style.overflow = isFormOpen ? "hidden" : "auto";
    }, [isFormOpen]);

    return (
        <>

            <div className="w-full fixed top-0 z-50">
                <nav
                    className={`max-w-7xl mx-auto px-6 py-4 flex justify-between items-center text-white transition-all duration-500
                        ${scrolled
                            ? 'bg-gray-950/90 backdrop-blur-xl border-b border-green-400/10 rounded-b-2xl shadow-xl shadow-black/30'
                            : 'bg-transparent'
                        }`}
                >
                    {/* Logo */}
                    <div className="flex items-center gap-2.5 cursor-pointer">
                        <div className="w-10 h-10 flex items-center justify-center bg-linear-to-br from-green-400 to-green-600 rounded-xl shadow-lg shadow-green-500/30">
                            <FaHospitalUser size={20} color="white" />
                        </div>
                        <span className="text-xl font-bold tracking-tight hidden sm:block">
                            Medi<span className="text-green-400">co</span>
                        </span>
                    </div>

                    {/* Desktop Links */}
                    <ul className="hidden md:flex items-center gap-1">
                        {navsection.map((item) => (
                            <li key={item.name}>
                                <Link
                                    to={item.path}
                                    smooth
                                    spy
                                    offset={-80}
                                    duration={600}
                                    activeClass="text-green-400 bg-green-400/10"
                                    className="block text-sm font-medium tracking-widest uppercase text-white hover:text-white hover:bg-white/5 px-4 py-2 rounded-lg cursor-pointer transition-all duration-200"
                                >
                                    {item.name}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    {/* Desktop CTA */}
                    <button
                        onClick={() => setIsFormOpen(true)}
                        className="hidden md:block text-sm font-semibold tracking-wide text-green-400 border border-green-400/50 hover:bg-green-400 hover:text-gray-950 px-5 py-2 rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-green-400/30 hover:-translate-y-px"
                    >
                        Book Appointment
                    </button>

                    {/* Hamburger */}
                    <button className="md:hidden text-white p-1" onClick={() => setIsOpen(!isOpen)}>
                        {isOpen ? <HiX size={28} /> : <HiMenu size={28} />}
                    </button>
                </nav>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: -8, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -8, scale: 0.98 }}
                            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                            className="md:hidden mx-4 mt-1 bg-gray-950/95 backdrop-blur-2xl border border-green-400/10 rounded-2xl px-4 py-4 flex flex-col gap-1 shadow-2xl shadow-black/50"
                        >
                            {navsection.map((item, i) => (
                                <motion.div
                                    key={item.name}
                                    initial={{ opacity: 0, x: -6 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.04 }}
                                >
                                    <Link
                                        to={item.path}
                                        smooth
                                        offset={-80}
                                        duration={600}
                                        onClick={() => setIsOpen(false)}
                                        className="flex items-center justify-between text-sm font-medium tracking-widest uppercase text-white/60 hover:text-white hover:bg-white/5 px-4 py-3 rounded-xl cursor-pointer transition-all duration-200 group"
                                    >
                                        {item.name}
                                        <span className="text-green-400 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-200">→</span>
                                    </Link>
                                </motion.div>
                            ))}

                            <div className="h-px bg-white/5 my-1" />

                            <button
                                onClick={() => { setIsFormOpen(true); setIsOpen(false); }}
                                className="w-full text-sm font-semibold tracking-wide bg-gradient-to-r from-green-400 to-green-500 text-gray-950 py-3 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-green-400/30 hover:-translate-y-px"
                            >
                                Book Appointment
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* MODAL */}
            <AnimatePresence>
                {isFormOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 z-[2000] flex items-center justify-center p-4"
                    >
                        {/* Backdrop */}
                        <div
                            className="absolute inset-0 bg-black/70 backdrop-blur-md"
                            onClick={() => setIsFormOpen(false)}
                        />

                        {/* Card */}
                        <motion.div
                            initial={{ opacity: 0, y: 20, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 12, scale: 0.97 }}
                            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                            className="relative bg-gray-950 border border-green-400/20 rounded-2xl p-8 w-full max-w-md shadow-2xl shadow-black/60"
                        >
                            {/* Close */}
                            <button
                                onClick={() => setIsFormOpen(false)}
                                className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-white/50 hover:text-white transition-all duration-200 text-sm"
                            >
                                ✕
                            </button>

                            {/* Header */}
                            <div className="mb-7">
                                <p className="text-xs font-semibold tracking-[0.15em] uppercase text-green-400 mb-1">Medico Health</p>
                                <h2 className="text-2xl font-bold text-white tracking-tight">Get in Touch</h2>
                                <p className="text-sm text-white/40 mt-1">We'll respond within 24 hours</p>
                            </div>

                            {/* Form */}
                            <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
                                <div>
                                    <label className="block text-xs font-semibold tracking-widest uppercase text-white/40 mb-1.5">Full Name</label>
                                    <input
                                        type="text"
                                        placeholder="Jane Smith"
                                        className="w-full bg-white/5 border border-white/10 focus:border-green-400/50 rounded-xl px-4 py-3 text-white text-sm placeholder-white/20 outline-none transition-all duration-200 focus:ring-2 focus:ring-green-400/10"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold tracking-widest uppercase text-white/40 mb-1.5">Email Address</label>
                                    <input
                                        type="email"
                                        placeholder="jane@example.com"
                                        className="w-full bg-white/5 border border-white/10 focus:border-green-400/50 rounded-xl px-4 py-3 text-white text-sm placeholder-white/20 outline-none transition-all duration-200 focus:ring-2 focus:ring-green-400/10"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold tracking-widest uppercase text-white/40 mb-1.5">Message</label>
                                    <textarea
                                        placeholder="How can we help you?"
                                        rows={4}
                                        className="w-full bg-white/5 border border-white/10 focus:border-green-400/50 rounded-xl px-4 py-3 text-white text-sm placeholder-white/20 outline-none transition-all duration-200 focus:ring-2 focus:ring-green-400/10 resize-none"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="w-full bg-linear-to-r from-green-400 to-green-500 text-gray-950 font-semibold text-sm tracking-wide py-3.5 rounded-xl transition-all duration-300 hover:shadow-xl hover:shadow-green-400/40 hover:-translate-y-px mt-1"
                                >
                                    Send Message
                                </button>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navigation;