import React, { useState } from 'react';
import { useDragLayer, useDrop } from 'react-dnd';
import { useAppDispatch, useAppSelector } from '../store';
import { selectItemAmount, setItemAmount } from '../store/inventory';
import { DragSource } from '../typings';
import { onUse } from '../dnd/onUse';
import { onGive } from '../dnd/onGive';
import { Locale } from '../store/locale';
import Icono from './Icono';
import { tirar } from './acciones';
import { escribiendo, numero, T } from './datos';

const Destino: React.FC<{ icono: string; texto: string; hacer: (o: DragSource) => void }> = ({ icono, texto, hacer }) => {
  const [{ encima }, soltar] = useDrop<DragSource, void, { encima: boolean }>(
    () => ({
      accept: 'SLOT',
      canDrop: (o) => o.inventory === 'player',
      collect: (m) => ({ encima: m.isOver() && m.canDrop() }),
      drop: (o) => hacer(o),
    }),
    [hacer]
  );
  return (
    <div className={`destino${encima ? ' encima' : ''}`} ref={(e) => void soltar(e)}>
      <Icono n={icono} />
      {texto}
    </div>
  );
};

const usar = (o: DragSource) => onUse(o.item);
const dar = (o: DragSource) => onGive(o.item);

const Isla: React.FC = () => {
  const n = useAppSelector(selectItemAmount);
  const dispatch = useAppDispatch();
  const [, setFoco] = useState(false);
  const lleva = useDragLayer((m) => m.isDragging() && (m.getItem() as DragSource | null)?.inventory === 'player');
  const pon = (x: number) => dispatch(setItemAmount(Math.max(0, Math.min(9999999, x))));

  return (
    <div className={`isla${lleva ? ' abierta' : ''}`}>
      <div className="cantidad" aria-hidden={lleva}>
        <button onClick={() => pon(n - 1)} disabled={!n} aria-label={T('menos', 'Quitar uno')}>
          <Icono n="minus" />
        </button>
        <label>
          <small>{T('cantidad', 'Cantidad')}</small>
          <input
            inputMode="numeric"
            value={n ? numero(n) : ''}
            placeholder={T('todo', 'Todo')}
            onFocus={() => {
              setFoco(true);
              escribiendo(true);
            }}
            onBlur={() => {
              setFoco(false);
              escribiendo(false);
            }}
            onChange={(e) => pon(parseInt(e.target.value.replace(/\D/g, ''), 10) || 0)}
          />
        </label>
        <button onClick={() => pon(n + 1)} aria-label={T('mas', 'Añadir uno')}>
          <Icono n="plus" />
        </button>
      </div>
      <div className="destinos" aria-hidden={!lleva}>
        <Destino icono="hand" texto={Locale.ui_use || 'Usar'} hacer={usar} />
        <Destino icono="hand-arrow-down" texto={Locale.ui_give || 'Dar'} hacer={dar} />
        <Destino icono="trash" texto={Locale.ui_drop || 'Tirar'} hacer={tirar} />
      </div>
    </div>
  );
};

export default Isla;
