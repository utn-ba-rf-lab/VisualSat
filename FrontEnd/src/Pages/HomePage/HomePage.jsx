import React from 'react'
import './HomePage.css'
import HeroSection from './HeroSection/HeroSection'
import SatellitesPage from './SatellitesSection/SatellitesPage'

const HomePage = () => {
  return (
    <div className='homePage'>
      <HeroSection/>
      <SatellitesPage/>
    </div>
  )
}

export default HomePage