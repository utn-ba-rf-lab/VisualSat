import React, { useEffect } from 'react';
import './Pasadas.css';
import { usePasadas } from '../../../Context/PasadasContext';
import PasadasList from '../../../components/PasadasList/PasadasList';

const Pasadas = ({ satName, satId }) => {
    const { 
        pasadasSatelite, 
        loading, 
        error, 
        fetchPasadasPorSatelite 
    } = usePasadas();
    
    useEffect(() => {
        if (satId) {
            fetchPasadasPorSatelite(satId);
        }
    }, [satId, fetchPasadasPorSatelite]);
    console.log(pasadasSatelite);
    console.log(fetchPasadasPorSatelite);

    return (
        <div className="pasadasCointainer">
            <div className='pasadasDataContainer'>
                <PasadasList
                    title="Próximas pasadas"
                    pasadas={pasadasSatelite}
                    loading={loading}
                    error={error}
                    emptyMessage="No hay próximas pasadas disponibles."
                />
            </div>
        </div>
    )
}

export default Pasadas;