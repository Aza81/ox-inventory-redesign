import React, { useEffect, useRef, useState } from 'react';
import { useDrop } from 'react-dnd';
import { useAppDispatch, useAppSelector } from '../store';
import { closeTooltip } from '../store/tooltip';
import { selectIsBusy, selectLeftInventory, selectRightInventory } from '../store/inventory';
import { DragSource, Inventory } from '../typings';
import { fetchNui } from '../utils/fetchNui';
import { isEnvBrowser } from '../utils/misc';
import { Locale } from '../store/locale';
import Icono from './Icono';
import Isla from './Isla';
import Peso from './Peso';
import Rejilla, { peso } from './Rejilla';
import Personaje from './Personaje';
import Opciones from './Opciones';
import { Taller, Tienda } from './Tienda';
import { tirar } from './acciones';
import { LOGO } from './logo';
import { conectado, conectar, escribiendo, Estado, ficha, pedirEstado, T } from './datos';
import { aplicar, leer } from './ajustes';

const ICONOS: Record<string, string> = {
  shop: 'storefront',
  crafting: 'hammer',
  trunk: 'car',
  glovebox: 'car',
  drop: 'hand-palm',
  newdrop: 'hand-palm',
  container: 'backpack',
  otherplayer: 'user',
  inspect: 'user',
  dumpster: 'trash',
};

const NOMBRES: Record<string, [string, string]> = {
  trunk: ['maletero', 'Maletero'],
  glovebox: ['guantera', 'Guantera'],
  drop: ['suelo', 'En el suelo'],
  dumpster: ['basura', 'Contenedor'],
  shop: ['tienda', 'Tienda'],
  crafting: ['taller', 'Taller'],
};

const CATEGORIAS: [string, string][] = [
  ['todo', 'Todo'],
  ['armas', 'Armas'],
  ['comida', 'Comida'],
  ['salud', 'Salud'],
  ['otros', 'Otros'],
];

const Marcadores: React.FC = () => {
  const [e, setE] = useState<Estado>({});
  useEffect(() => {
    let vivo = true;
    const mira = () => pedirEstado().then((x) => vivo && setE(x));
    mira();
    const t = setInterval(mira, 2000);
    return () => {
      vivo = false;
      clearInterval(t);
    };
  }, []);
  const lista: [keyof Estado, string, string][] = [
    ['vida', 'heart', 'Vida'],
    ['chaleco', 'shield', 'Chaleco'],
    ['comida', 'hamburger', 'Hambre'],
    ['agua', 'drop', 'Sed'],
  ];
  const hay = lista.filter(([k]) => typeof e[k] === 'number');
  if (!hay.length) return null;
  return (
    <footer className="marcadores">
      {hay.map(([k, icono, nombre]) => (
        <div key={k} data-que={k} title={T(k, nombre)}>
          <Icono n={icono} />
          <span>
            <i style={{ width: `${Math.max(0, Math.min(100, e[k]!))}%` }} />
          </span>
          <b>{Math.round(e[k]!)}</b>
        </div>
      ))}
    </footer>
  );
};

const Mio: React.FC<{ inv: Inventory }> = ({ inv }) => {
  const [vista, setVista] = useState('mochila');
  const [cat, setCat] = useState('todo');
  const [texto, setTexto] = useState('');
  const [listo, setListo] = useState(conectado);

  useEffect(() => {
    conectar().then(() => setListo(conectado));
    return () => escribiendo(false);
  }, []);

  return (
    <aside className="aparato mio">
      <header>
        <svg className="nd" viewBox="-6 24 546 480" dangerouslySetInnerHTML={{ __html: LOGO }} />
        <nav className="pestanas">
          <button aria-pressed={vista === 'mochila'} onClick={() => setVista('mochila')}>
            <Icono n="backpack" />
            {T('mochila', 'Mochila')}
          </button>
          {listo && ficha.ropa && (
            <button aria-pressed={vista === 'ropa'} onClick={() => setVista('ropa')}>
              <Icono n="coat-hanger" />
              {T('ropa', 'Ropa')}
            </button>
          )}
          <button aria-pressed={vista === 'ajustes'} onClick={() => setVista('ajustes')}>
            <Icono n="faders" />
            {T('ajustes', 'Ajustes')}
          </button>
        </nav>
        <button className="cerrar" aria-label={Locale.ui_close || 'Cerrar'} onClick={() => fetchNui('exit')}>
          <Icono n="x" />
        </button>
      </header>
      {vista === 'mochila' && (
        <>
          <div className="titulo">
            <h2>{inv.label || T('mochila', 'Mochila')}</h2>
            <Peso lleva={peso(inv)} tope={inv.maxWeight || 0} />
          </div>
          <div className="filtros">
            {CATEGORIAS.map(([id, n]) => (
              <button key={id} aria-pressed={cat === id} onClick={() => setCat(id)}>
                {T(`cat_${id}`, n)}
              </button>
            ))}
            {listo && (
              <input
                type="text"
                value={texto}
                placeholder={T('buscar', 'Buscar')}
                onFocus={() => escribiendo(true)}
                onBlur={() => escribiendo(false)}
                onChange={(e) => setTexto(e.target.value)}
              />
            )}
          </div>
          <Rejilla key={String(listo)} inv={inv} filtro={cat} texto={texto} rapidos />
        </>
      )}
      {vista === 'ropa' && <Personaje />}
      {vista === 'ajustes' && <Opciones />}
      {listo && <Marcadores />}
    </aside>
  );
};

const Otro: React.FC<{ inv: Inventory }> = ({ inv }) => {
  const nombre = NOMBRES[inv.type];
  const titulo = nombre && (inv.type !== 'shop' && inv.type !== 'crafting') ? T(nombre[0], nombre[1]) : inv.label || (nombre ? T(nombre[0], nombre[1]) : inv.id);
  const matricula = inv.type === 'trunk' || inv.type === 'glovebox' ? inv.label : '';
  return (
    <aside className="aparato otro" data-tipo={inv.type}>
      <div className="titulo">
        <span className="que">
          <Icono n={ICONOS[inv.type] || 'package'} />
        </span>
        <h2>
          {titulo}
          {matricula && matricula !== titulo && <small>{matricula}</small>}
        </h2>
        {!!inv.maxWeight && <Peso lleva={peso(inv)} tope={inv.maxWeight} />}
      </div>
      {inv.type === 'shop' ? <Tienda inv={inv} /> : inv.type === 'crafting' ? <Taller inv={inv} /> : <Rejilla inv={inv} />}
    </aside>
  );
};

const Mesa: React.FC = () => {
  const dispatch = useAppDispatch();
  const mio = useAppSelector(selectLeftInventory);
  const otro = useAppSelector(selectRightInventory);
  const ocupado = useAppSelector(selectIsBusy);
  const calle = useRef<HTMLDivElement>(null);

  useEffect(() => {
    aplicar(leer());
    return () => void dispatch(closeTooltip());
  }, []);

  const [{ encima }, soltar] = useDrop<DragSource, void, { encima: boolean }>(() => {
    const fuera = (p: { x: number; y: number } | null) => !!p && document.elementFromPoint(p.x, p.y) === calle.current;
    return {
      accept: 'SLOT',
      canDrop: (o) => o.inventory === 'player',
      collect: (m) => ({ encima: m.isOver() && m.canDrop() && fuera(m.getClientOffset()) }),
      drop: (o, m) => {
        if (fuera(m.getClientOffset())) tirar(o);
      },
    };
  }, []);

  soltar(calle);
  const vacio = !otro.type || (otro.type === 'newdrop' && !otro.items.some((i) => i.name));

  return (
    <div className={`mesa${isEnvBrowser() || !ocupado ? '' : ' ocupada'}`}>
      <div className={`calle${encima ? ' encima' : ''}`} ref={calle} />
      {!vacio && <Otro inv={otro} />}
      <Isla />
      <Mio inv={mio} />
    </div>
  );
};

export default Mesa;
