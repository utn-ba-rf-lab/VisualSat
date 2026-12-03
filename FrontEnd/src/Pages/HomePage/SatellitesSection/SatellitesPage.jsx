import React from 'react'
import { satellites } from '../../../data/satellites.js'
import './SatellitesPage.css'
import SatelliteSection from "./Satellites/SatelliteSection.jsx";

const SatellitesPage = () => {
  return (
    <div className='SatellitesPage'>
      {
        satellites.map(satellite => (
          <SatelliteSection satellite={satellite} satId={satellite.id} key={satellite.id}/>
        ))
      }
    </div>
  )
}

export default SatellitesPage