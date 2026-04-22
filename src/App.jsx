import React from 'react'
import About from './Components/About';
import Department from './Components/Department';
import Contact from './Components/Contact';
import Hero from './Components/Hero';
import Testimonial from './Components/Testimonial';
import { Routes, Route } from 'react-router-dom';
import Navigation from './Components/Navigation';
import { Element } from 'react-scroll';
import Footer from './Components/Footer';
const App = () => {
  const headanimate = {
    initial: { opacity: 0, y: 50 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { amount: 0.3, once: true },
    transition: { duration: 0.5, ease: "linear" }
  }
  return (
    <>
      <Navigation />
      <Element name="home">
        <Hero />
      </Element>

      <Element name="department">
        <Department value={headanimate} />
      </Element>

      <Element name="about">
        <About />
      </Element>

      <Element name="contact">
        <Contact value={headanimate} />
      </Element>

      <Element name="testimonial">
        <Testimonial />
      </Element>

      <Footer />
    </>
  )
}

export default App