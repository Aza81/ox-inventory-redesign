import React, { useState } from 'react';
import { Locale } from '../store/locale';
import { Ajustes, aplicar, COLORES, leer } from './ajustes';
import { T } from './datos';

const Opciones: React.FC = () => {
  const [a, setA] = useState<Ajustes>(leer);
  const pon = (x: Partial<Ajustes>) => {
    const n = { ...a, ...x };
    setA(n);
    aplicar(n);
  };
  const ayudas = [
    [T('tecla_derecho', 'Clic derecho'), Locale.ui_rmb || 'Abrir el menú del objeto'],
    [T('tecla_alt', 'Alt + clic'), Locale.ui_alt_lmb || 'Usar el objeto'],
    [T('tecla_ctrl', 'Ctrl + clic'), Locale.ui_ctrl_lmb || 'Pasar al otro inventario'],
    [T('tecla_mayus', 'Mayús + arrastrar'), Locale.ui_shift_drag || 'Mover la mitad'],
  ];
  return (
    <div className="opciones rueda">
      <section>
        <h3>{T('color', 'Color')}</h3>
        <div className="colores">
          {COLORES.map((c) => (
            <button key={c} style={{ background: c }} aria-pressed={a.color === c} aria-label={c} onClick={() => pon({ color: c })} />
          ))}
        </div>
      </section>
      <section>
        <h3>{T('talla', 'Tamaño')}</h3>
        <input
          type="range"
          min={0.8}
          max={1.2}
          step={0.05}
          value={a.talla}
          style={{ '--p': `${((a.talla - 0.8) / 0.4) * 100}%` } as React.CSSProperties}
          onChange={(e) => pon({ talla: +e.target.value })}
        />
      </section>
      <section>
        <h3>{T('lado', 'Tu inventario')}</h3>
        <div className="pestanas chicas">
          <button aria-pressed={a.lado === 'izquierda'} onClick={() => pon({ lado: 'izquierda' })}>
            {T('izquierda', 'Izquierda')}
          </button>
          <button aria-pressed={a.lado === 'derecha'} onClick={() => pon({ lado: 'derecha' })}>
            {T('derecha', 'Derecha')}
          </button>
        </div>
      </section>
      <section>
        <h3>{T('nombres', 'Nombre de los objetos')}</h3>
        <button className="palanca" role="switch" aria-checked={a.nombres} aria-label={T('nombres', 'Nombre de los objetos')} onClick={() => pon({ nombres: !a.nombres })}>
          <i />
        </button>
      </section>
      <dl>
        {ayudas.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
};

export default Opciones;
