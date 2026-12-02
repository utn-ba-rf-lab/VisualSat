import React from 'react';
import './PasadasList.css';

const PasadasList = ({ title, pasadas, loading, error, emptyMessage }) => {
  return (
    <div className="pasadasData">
      <h5 className="text">{title}</h5>
      <div className="eachPasadaContainer">
        
        {loading && <p className="text">Cargando pasadas...</p>}
        
        {!loading && error && (
          <p className="text error">Ocurrió un error al cargar las pasadas.</p>
        )}
        
        {!loading && !error && pasadas.length === 0 && (
          <p className="text empty">{emptyMessage}</p>
        )}
        
        {!loading && !error && pasadas.map((pasada, index) => (
          <p key={pasada.id || index} className="text">
            {pasada.aos} : {pasada.sate_name} Inclination: {pasada.elev_max}
          </p>
        ))}

      </div>
    </div>
  );
};

export default PasadasList;