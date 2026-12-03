import React, { useState, useEffect } from 'react';
import Pasadas from './Pasadas/Pasadas';
import SatGallery from './SatGallery/SatGallery';
import { useParams } from 'react-router-dom';
import './SatellitesAllImages.css';
import SatelitesService from '../../services/satelites';

const SatellitesAllImages = () => {
  const { satId } = useParams();
  const [satData, setSatData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSatellite = async () => {
      setLoading(true);
      setError(null);
      
      try {
        // Se envía el id como parámetro de query a la petición GET
        // Ajusta la key a 'sate_id' si tu backend lo espera con ese nombre en lugar de 'id'
        const response = await SatelitesService.listarSatelites({ id: satId });
        
        // Si el endpoint de listar devuelve un array (ej. filtrado), tomamos el primer elemento
        const data = Array.isArray(response) ? response[0] : response;
        
        setSatData(data);
      } catch (err) {
        setError(err.message || "Ocurrió un error al cargar el satélite");
      } finally {
        setLoading(false);
      }
    };

    if (satId) {
      fetchSatellite();
    }
  }, [satId]);

  if (loading) {
    return (
      <div className='satellitesAllImages'>
        <p className='text'>Cargando información del satélite...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className='satellitesAllImages'>
        <p className='text error'>{error}</p>
      </div>
    );
  }

  if (!satData) {
    return (
      <div className='satellitesAllImages'>
        <p className='text empty'>Satélite no encontrado.</p>
      </div>
    );
  }

  // Tolerancia de mapeo: permite usar 'nombre' si el backend devuelve eso en vez de 'title'
  const satName = satData.title || satData.nombre;

  return (
    <div className='satellitesAllImages'>
        <h3 className='text'>{satName}</h3>
        
        <Pasadas satName={satName} satId={satId} />
        
        {/* Se envía un array vacío por defecto por si el backend aún no retorna imágenes */}
        <SatGallery images={satData.images || []} />
    </div>
  )
}

export default SatellitesAllImages;