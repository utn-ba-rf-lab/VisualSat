import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import PasadasService from '../services/pasadas.js';

const PasadasContext = createContext(null);

export const PasadasProvider = ({ children }) => {
  const [pasadas, setPasadas] = useState([]);
  const [pasadasSatelite, setPasadasSatelite] = useState([]);
  const [sateliteActivo, setSateliteActivo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPasadas = useCallback(async (tipo = "proximas", sate_id = "") => {
    setLoading(true);
    try {
      let pasadasData;
      const params = (sate_id === "") ? {} : { sate_id: sate_id };
      
      if (tipo === "proximas") {
        pasadasData = await PasadasService.obtenerPasadas(params);
        console.debug("Pasadas: ", pasadasData);
      } else {
        pasadasData = await PasadasService.obtenerPasadasAnteriores(params);
        console.debug("Pasadas: ", pasadasData);
      }
      
      setPasadas(pasadasData);
      setError(null);
    } catch (err) {
      console.error("Error al obtener pasadas:", err);
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchPasadasPorSatelite = useCallback(async (sateliteId) => {
    if (!sateliteId) return;
    
    setLoading(true);
    setError(null);
    setSateliteActivo(sateliteId);
    
    try {
      const data = await PasadasService.obtenerPasadas({ sate_id: sateliteId });
      
      setPasadasSatelite(data);
      return data;
    } catch (err) {
      console.error(`Error al obtener pasadas para ${sateliteId}:`, err);
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const limpiarFiltroSatelite = useCallback(() => {
    setPasadasSatelite([]);
    setSateliteActivo(null);
  }, []);

  useEffect(() => {
    fetchPasadas();
  }, [fetchPasadas]);

  return (
    <PasadasContext.Provider
      value={{
        pasadas,
        pasadasSatelite,
        sateliteActivo,
        loading,
        error,
        refetchPasadas: fetchPasadas,
        fetchPasadasPorSatelite,
        limpiarFiltroSatelite
      }}
    >
      {children}
    </PasadasContext.Provider>
  );
};

export const usePasadas = () => {
  const context = useContext(PasadasContext);
  if (!context) {
    throw new Error('usePasadas debe usarse dentro de un PasadasProvider');
  }
  return context;
};