import React from 'react';
import './PasadasList.css';

const PasadasList = ({ title, pasadas, loading, error, emptyMessage }) => {
  return (
    <div className="pasadasData">
      <h5 className="text">{title}</h5>
      <div className="eachPasadaContainer">
        
        {loading && <p className="text message">Cargando pasadas...</p>}
        
        {!loading && error && (
          <p className="text error message">Ocurrió un error al cargar las pasadas.</p>
        )}
        
        {!loading && !error && pasadas.length === 0 && (
          <p className="text empty message">{emptyMessage}</p>
        )}
        
        {!loading && !error && pasadas.map((pasada, index) => (
          <div key={pasada.id || index} className="pasada-row text">
            <span className="pasada-time">{pasada.aos}</span>
            <span className="pasada-name">{pasada.sate_name}</span>
            <span className="pasada-elev">
              <span className="accent-label">Inclination:</span> {pasada.elev_max}
            </span>
          </div>
        ))}

      </div>
    </div>
  );
};

export default PasadasList;