import React, { useEffect } from 'react';
import './PasadasModal.css';
import PasadasList from '../../PasadasList/PasadasList';
import { usePasadas } from '../../../Context/PasadasContext';

const PasadasModal = ({ isOpen, onClose }) => {
  const { pasadas, loading, error } = usePasadas();

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="pasadas-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pasadas-modal-title"
    >
      <div className="PasadasModalCard" onClick={(e) => e.stopPropagation()}>
        <div className="pasadasModalHeader">
          <h4 id="pasadas-modal-title">Pasadas</h4>
          <button
            type="button"
            className="pasadas-modal-close"
            onClick={onClose}
            aria-label="Cerrar modal de pasadas"
          >
            &times;
          </button>
        </div>

        <div className="pasadasModalDataContainer">
            <PasadasList
                title="Próximas pasadas"
                pasadas={pasadas || []}
                loading={loading}
                error={error}
                emptyMessage="No hay próximas pasadas disponibles."
            />
        </div>
      </div>
    </div>
  );
};

export default PasadasModal;