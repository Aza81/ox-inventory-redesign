import React, { useState } from 'react';
import { fetchNui } from '../utils/fetchNui';
import { isEnvBrowser } from '../utils/misc';
import Icono from './Icono';
import { ficha, T } from './datos';

const PRENDAS: [string, string, string][] = [
  ['gorro', 'baseball-cap', 'Gorro'],
  ['gafas', 'sunglasses', 'Gafas'],
  ['mascara', 'mask-happy', 'Máscara'],
  ['orejas', 'ear', 'Orejas'],
  ['camiseta', 't-shirt', 'Camiseta'],
  ['chaleco', 'shield-chevron', 'Chaleco'],
  ['mochila', 'backpack', 'Mochila'],
  ['reloj', 'watch', 'Reloj'],
  ['pantalon', 'pants', 'Pantalón'],
  ['zapatos', 'sneaker', 'Zapatos'],
];

const Personaje: React.FC = () => {
  const [puestas, setPuestas] = useState<Record<string, boolean>>(ficha.puestas || {});
  const [ocupado, setOcupado] = useState(false);

  const pulsar = async (id: string) => {
    if (ocupado) return;
    setOcupado(true);
    const r = isEnvBrowser() ? { ...puestas, [id]: puestas[id] === false } : await fetchNui<any>('nd:ropa', id).catch(() => null);
    if (r) {
      ficha.puestas = r;
      setPuestas(r);
    }
    setOcupado(false);
  };

  return (
    <div className="ropa">
      <p className="nota">{T('ropa_nota', 'Pulsa una prenda para quitártela y otra vez para ponértela.')}</p>
      <div className="prendas">
        {PRENDAS.map(([id, icono, nombre]) => (
          <button key={id} className={puestas[id] === false ? 'fuera' : ''} aria-pressed={puestas[id] !== false} onClick={() => pulsar(id)}>
            <Icono n={icono} />
            {T(`ropa_${id}`, nombre)}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Personaje;
