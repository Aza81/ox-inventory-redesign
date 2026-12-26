import React from 'react';

const archivos = import.meta.glob('../iconos/*.svg', { query: '?raw', import: 'default', eager: true }) as Record<
  string,
  string
>;

const Icono: React.FC<{ n: string }> = ({ n }) => (
  <span className="ico" dangerouslySetInnerHTML={{ __html: archivos[`../iconos/${n}.svg`] || '' }} />
);

export default Icono;
