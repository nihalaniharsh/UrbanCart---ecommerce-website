import React from 'react'
import Hero from './Components/Hero'
import Navbar from './Components/Navbar'
import CompanyLogo from './Components/CompanyLogo'
import Products from './Components/Products'
import CTA from './Components/CTA'
import AppDownload from './Components/AppDownload'
import Footer from './Components/Footer'
import Testimonial from './Components/Testimonial'

const App = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <CompanyLogo/>
      <Products/>
      <CTA/>
      <AppDownload/>
      <Testimonial/>
      <Footer/>
      
    </div>
  )
}

export default App