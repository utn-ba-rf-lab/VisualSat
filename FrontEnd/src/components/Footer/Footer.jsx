import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Footer.css';
import PasadasModal from '../Modals/PasadasModal/PasadasModal';
import NosotrosModal from '../Modals/NosotrosModal/NosotrosModal';
import SatelitesModal from '../Modals/SatelitesModal/SatelitesModal';

const Footer = () => {
  const navigate = useNavigate();
  
  // Estados para controlar los modales
  const [pasadasModalOpen, setPasadasModalOpen] = useState(false);
  const [nosotrosModalOpen, setNosotrosModalOpen] = useState(false);
  const [satelitesModalOpen, setSatelitesModalOpen] = useState(false);

  const handleInicioClick = () => {
    navigate('/');
    window.scrollTo(0, 0); // Para que al ir al inicio la página suba
  };

  return (
    <>
      <footer className='footerContainer'>
          <div className='footerTitle'>
              <h5>VisualSat</h5>
              <span>Visualización de imágenes satelitales.</span>
          </div>
          
          <div className='footerContent'>
              <div className='footerlinks'>
                  <p className="footer-button" onClick={handleInicioClick}>Inicio</p>
                  <p className="footer-button" onClick={() => setSatelitesModalOpen(true)}>Satélites</p>
                  <p className="footer-button" onClick={() => setPasadasModalOpen(true)}>Pasadas</p>
              </div>
              
              <div className='footerOficialData'>
                  <p className="footer-button" onClick={() => setNosotrosModalOpen(true)}>Nosotros</p>
                  <span>©2026 VisualSat</span>
              </div>
          </div>
      </footer>

      {/* Modales */}
      <PasadasModal
        isOpen={pasadasModalOpen}
        onClose={() => setPasadasModalOpen(false)}
      />
      
      <NosotrosModal
        isOpen={nosotrosModalOpen}
        onClose={() => setNosotrosModalOpen(false)}
      />

      <SatelitesModal
        isOpen={satelitesModalOpen}
        onClose={() => setSatelitesModalOpen(false)}
      />
    </>
  );
};

export default Footer;