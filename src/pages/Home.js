import React from 'react'
import About from '../component/About'
import Navbar from '../component/Navbar'
import Hero from '../component/Hero'
import Contact from '../component/Contact'

const Home = () => {
  return (
    <div>
        <Navbar/>
        <Hero/>
      <About/>
      <Contact/>
    </div>
  )
}

export default Home
