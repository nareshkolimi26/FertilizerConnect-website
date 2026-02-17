import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Brands from './components/Brands'
import HowItWorks from './components/HowItWorks'
import Features from './components/Features'
import Personas from './components/Personas'
import CTA from './components/CTA'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Brands />
      <HowItWorks />
      <Features />
      <Personas />
      <CTA />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
