import React from 'react';
import { kilos } from './datos';

const Peso: React.FC<{ lleva: number; tope: number }> = ({ lleva, tope }) => {
  const p = tope ? lleva / tope : 0;
  return (
    <div className={`peso${p > 0.9 ? ' lleno' : ''}`}>
      <b>{kilos(lleva)}</b>
      <span className="bloques">
        {Array.from({ length: 12 }, (_, i) => (
          <i key={i} className={p > 0 && i < Math.max(1, Math.round(p * 12)) ? 'on' : ''} />
        ))}
      </span>
      <small>{kilos(tope)} kg</small>
    </div>
  );
};

export default Peso;
