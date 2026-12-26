import React, { useEffect, useState } from 'react';
import { Inventory, SlotWithItem } from '../typings';
import { getItemUrl, isSlotWithItem } from '../helpers';
import { useAppSelector } from '../store';
import { selectIsBusy } from '../store/inventory';
import { Items } from '../store/items';
import InventorySlot from '../components/inventory/InventorySlot';
import Icono from './Icono';
import { comprar, fabricar } from './acciones';
import { etiqueta, numero, precio, T } from './datos';

export const Tienda: React.FC<{ inv: Inventory }> = ({ inv }) => {
  const [cesta, setCesta] = useState<Record<number, number>>({});
  const [pagando, setPagando] = useState(false);

  useEffect(() => setCesta({}), [inv.id]);

  const cambia = (slot: number, n: number) =>
    setCesta((c) => {
      const s = inv.items[slot - 1] as SlotWithItem;
      const tope = s.count === undefined ? 999 : s.count;
      const total = Math.max(0, Math.min(tope, (c[slot] || 0) + n));
      const r = { ...c, [slot]: total };
      if (!total) delete r[slot];
      return r;
    });

  const lineas = Object.entries(cesta)
    .map(([slot, n]) => ({ item: inv.items[+slot - 1] as SlotWithItem, n }))
    .filter((l) => l.item?.name);
  const totales: Record<string, number> = {};
  lineas.forEach(({ item, n }) => {
    const m = item.currency || 'money';
    totales[m] = (totales[m] || 0) + (item.price || 0) * n;
  });

  const pagar = async () => {
    setPagando(true);
    await comprar(lineas, (slot, n) => cambia(slot, -n));
    setPagando(false);
  };

  return (
    <>
      <div className="rejilla rueda tienda">
        {inv.items.filter((i) => isSlotWithItem(i)).map((i) => (
          <InventorySlot
            key={i.slot}
            item={i}
            inventoryId={inv.id}
            inventoryType={inv.type}
            inventoryGroups={inv.groups}
            alPulsar={() => cambia(i.slot, 1)}
          />
        ))}
      </div>
      <section className="cesta">
        {!lineas.length ? (
          <p className="nota">{T('cesta_vacia', 'Pulsa un producto para echarlo a la cesta.')}</p>
        ) : (
          <>
            <ul>
              {lineas.map(({ item, n }) => (
                <li key={item.slot}>
                  <img src={getItemUrl(item)} alt="" />
                  <span>
                    <b>{etiqueta(item)}</b>
                    <small>{precio((item.price || 0) * n, item.currency)}</small>
                  </span>
                  <button onClick={() => cambia(item.slot, -1)} aria-label={T('menos', 'Quitar uno')}>
                    <Icono n="minus" />
                  </button>
                  <em>{numero(n)}</em>
                  <button onClick={() => cambia(item.slot, 1)} aria-label={T('mas', 'Añadir uno')}>
                    <Icono n="plus" />
                  </button>
                </li>
              ))}
            </ul>
            <button className="principal" disabled={pagando} onClick={pagar}>
              {T('pagar', 'Pagar')}
              <b>
                {Object.entries(totales)
                  .map(([m, n]) => precio(n, m))
                  .join(' + ')}
              </b>
            </button>
          </>
        )}
      </section>
    </>
  );
};

export const Taller: React.FC<{ inv: Inventory }> = ({ inv }) => {
  const [slot, setSlot] = useState(0);
  const ocupado = useAppSelector(selectIsBusy);
  const mochila = useAppSelector((s) => s.inventory.leftInventory.items);
  const lista = inv.items.filter((i) => isSlotWithItem(i));
  const item = (inv.items[slot - 1]?.name ? inv.items[slot - 1] : lista[0]) as SlotWithItem | undefined;
  const partes = Object.entries(item?.ingredients || {}).map(([nombre, pide]) => {
    const gasto = pide > 0 && pide < 1;
    const iguales = mochila.filter((s) => s.name === nombre);
    const tiene = gasto
      ? Math.max(0, ...iguales.map((s) => s.metadata?.durability ?? 0))
      : iguales.reduce((a, s) => a + (s.count || 0), 0);
    const falta = gasto ? pide * 100 : pide;
    return { nombre, gasto, falta, tiene, vale: tiene >= Math.max(falta, gasto ? falta : 1) };
  });

  return (
    <>
      <div className="rejilla rueda tienda">
        {lista.map((i) => (
          <InventorySlot
            key={i.slot}
            item={i}
            inventoryId={inv.id}
            inventoryType={inv.type}
            inventoryGroups={inv.groups}
            elegido={i.slot === item?.slot}
            alPulsar={() => setSlot(i.slot)}
          />
        ))}
      </div>
      {item && (
        <section className="cesta receta">
          <header>
            <h3>{etiqueta(item)}</h3>
            <span>
              <Icono n="clock" />
              {(item.duration ?? 3000) / 1000} s
            </span>
          </header>
          <ul>
            {partes.map((p) => (
              <li key={p.nombre} className={p.vale ? '' : 'falta'}>
                <img src={getItemUrl(p.nombre)} alt="" />
                <span>
                  <b>{Items[p.nombre]?.label || p.nombre}</b>
                </span>
                <em>
                  {p.gasto
                    ? `${Math.floor(p.tiene)} / ${Math.round(p.falta)} %`
                    : `${numero(p.tiene)} / ${numero(p.falta || 1)}`}
                </em>
              </li>
            ))}
          </ul>
          <button className="principal" disabled={ocupado || partes.some((p) => !p.vale)} onClick={() => fabricar(item)}>
            {T('fabricar', 'Fabricar')}
          </button>
        </section>
      )}
    </>
  );
};
