import React from 'react';
import Pasadas from './Pasadas/Pasadas';
import SatGallery from './SatGallery/SatGallery';
import { useParams } from 'react-router-dom';
import './SatellitesAllImages.css';
import { satellites } from '../../data/satellites.js';

const SatellitesAllImages = () => {
  const { satId } = useParams();
  const satData = satellites.find((sat) => sat.id == satId);
  console.log(satId);

  return (
    <div className='satellitesAllImages'>
        <h3 className='text'>{satData.title}</h3>
        
        <Pasadas satName={satData.title} satId={satId} />
        
        <SatGallery images={satData?.images} />
    </div>
  )
}

export default SatellitesAllImages;