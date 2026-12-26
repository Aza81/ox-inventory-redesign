import React, { useRef, useState } from 'react';
import useNuiEvent from '../hooks/useNuiEvent';
import { useAppSelector } from '../store';
import { selectLeftInventory } from '../store/inventory';
import SlideUp from '../components/utils/transitions/SlideUp';
import Pieza from './Pieza';
import { rareza } from './datos';

const Barra: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const reloj = useRef<number>(0);
  const items = useAppSelector(selectLeftInventory).items.slice(0, 5);

  useNuiEvent('toggleHotbar', () => {
    clearTimeout(reloj.current);
    if (!visible) reloj.current = window.setTimeout(() => setVisible(false), 3000);
    setVisible(!visible);
  });

  return (
    <SlideUp in={visible}>
      <div className="barra">
        {items.map((i) => (
          <div key={i.slot} className={`hueco${i.name ? '' : ' vacio'}`} data-rareza={rareza(i)}>
            <em className="tecla">{i.slot}</em>
            <Pieza item={i} />
          </div>
        ))}
      </div>
    </SlideUp>
  );
};

export default Barra;
