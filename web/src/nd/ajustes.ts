export type Ajustes = { color: string; talla: number; lado: 'derecha' | 'izquierda'; nombres: boolean };

export const COLORES = ['#57c9d8', '#9a8cfa', '#ffd60a', '#30d158', '#ff9f0a', '#ff5c7a'];

const BASE: Ajustes = { color: COLORES[0], talla: 1, lado: 'derecha', nombres: true };

export const leer = (): Ajustes => {
  try {
    return { ...BASE, ...JSON.parse(localStorage.getItem('nd-inventario') || '{}') };
  } catch {
    return BASE;
  }
};

export const aplicar = (a: Ajustes) => {
  const r = document.documentElement;
  r.style.setProperty('--acento', a.color);
  r.style.setProperty('--talla', String(a.talla));
  document.body.classList.toggle('izquierda', a.lado === 'izquierda');
  document.body.classList.toggle('sin-nombres', !a.nombres);
  try {
    localStorage.setItem('nd-inventario', JSON.stringify(a));
  } catch {
    return;
  }
};
