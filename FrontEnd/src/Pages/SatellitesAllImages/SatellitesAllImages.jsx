import React from 'react';
import Pasadas from './Pasadas/Pasadas';
import SatGallery from './SatGallery/SatGallery';
import { useParams } from 'react-router-dom';
import './SatellitesAllImages.css';
import { satellites } from '../../data/satellites.js';

const SatellitesAllImages = () => {
  const { satellitename } = useParams();
  const satData = satellites.find((sat) => sat.title === satellitename);

  return (
    <div className='satellitesAllImages'>
        <h3 className='text'>{satellitename}</h3>
        
        <Pasadas satName={satellitename} satId={satData?.id} />
        
        <SatGallery images={satData?.images} />
    </div>
  )
}

export default SatellitesAllImages;