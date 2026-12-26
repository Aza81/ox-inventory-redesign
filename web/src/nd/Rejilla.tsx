import React, { useEffect, useMemo, useState } from 'react';
import { Inventory, Slot } from '../typings';
import InventorySlot from '../components/inventory/InventorySlot';
import { useIntersection } from '../hooks/useIntersection';
import { getTotalWeight } from '../helpers';
import { categoria, etiqueta } from './datos';

const TANDA = 40;

export const peso = (inv: Inventory) => Math.floor(getTotalWeight(inv.items));

const Rejilla: React.FC<{ inv: Inventory; filtro?: string; texto?: string; rapidos?: boolean }> = ({
  inv,
  filtro = 'todo',
  texto = '',
  rapidos,
}) => {
  const [tandas, setTandas] = useState(1);
  const { ref, entry } = useIntersection({ threshold: 0.2 });

  useEffect(() => {
    if (entry?.isIntersecting) setTandas((t) => t + 1);
  }, [entry]);

  useEffect(() => setTandas(1), [inv.id, inv.type]);

  const busca = texto.trim().toLowerCase();
  const filtra = filtro !== 'todo' || !!busca;
  const lista = useMemo(() => {
    const base = rapidos ? inv.items.slice(5) : inv.items;
    if (!filtra) return base;
    return inv.items.filter(
      (i) =>
        i.name &&
        (filtro === 'todo' || categoria(i.name) === filtro) &&
        (!busca || etiqueta(i).toLowerCase().includes(busca) || i.name.toLowerCase().includes(busca))
    );
  }, [inv.items, filtro, busca, rapidos, filtra]);

  const hueco = (item: Slot, ultimo?: boolean) => (
    <InventorySlot
      key={`${inv.type}-${inv.id}-${item.slot}`}
      item={item}
      ref={ultimo ? ref : null}
      inventoryType={inv.type}
      inventoryGroups={inv.groups}
      inventoryId={inv.id}
    />
  );

  const corte = tandas * TANDA;
  return (
    <>
      {rapidos && !filtra && <div className="rejilla rapidos">{inv.items.slice(0, 5).map((i) => hueco(i))}</div>}
      <div className="rejilla rueda">{lista.slice(0, corte).map((i, k) => hueco(i, k === corte - 1))}</div>
    </>
  );
};

export default Rejilla;
