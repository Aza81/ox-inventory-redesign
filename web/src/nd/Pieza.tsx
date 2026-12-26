import React from 'react';
import { Slot, SlotWithItem } from '../typings';
import { getItemUrl, isSlotWithItem } from '../helpers';
import { etiqueta, numero } from './datos';

const Pieza: React.FC<{ item: Slot; children?: React.ReactNode }> = ({ item, children }) => {
  if (!isSlotWithItem(item)) return null;
  const d = item.durability;
  return (
    <>
      <span className="foto" style={{ backgroundImage: `url("${getItemUrl(item as SlotWithItem)}")` }} />
      {item.count > 1 && <b className="cuantos">{numero(item.count)}</b>}
      {children}
      <span className="nombre">{etiqueta(item)}</span>
      {d !== undefined && (
        <span className={`vida${d < 25 ? ' mal' : d < 50 ? ' regular' : ''}`}>
          <i style={{ width: `${Math.min(100, d)}%` }} />
        </span>
      )}
    </>
  );
};

export default Pieza;
