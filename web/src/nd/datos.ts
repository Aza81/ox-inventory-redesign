import { Locale } from '../store/locale';
import { Items } from '../store/items';
import { fetchNui } from '../utils/fetchNui';
import { isEnvBrowser } from '../utils/misc';
import { Slot } from '../typings';

export const T = (clave: string, texto: string) => Locale[`ui_nd_${clave}`] || texto;

export type Estado = { vida?: number; chaleco?: number; comida?: number; agua?: number };
export type Ficha = {
  ropa: boolean;
  categorias: Record<string, string[]>;
  rarezas: Record<string, string>;
  puestas?: Record<string, boolean>;
};

export const ficha: Ficha = { ropa: false, categorias: {}, rarezas: {} };
export let conectado = false;

export const conectar = async () => {
  if (isEnvBrowser()) {
    Object.assign(ficha, (window as any).ND_PRUEBA || {});
    conectado = !!(window as any).ND_PRUEBA;
    return;
  }
  try {
    const r = await fetchNui<Ficha>('nd:ficha');
    if (!r) return;
    Object.assign(ficha, r);
    conectado = true;
  } catch {
    conectado = false;
  }
};

export const pedirEstado = async (): Promise<Estado> => {
  if (isEnvBrowser()) return { vida: 86, chaleco: 40, comida: 72, agua: 55 };
  try {
    return (await fetchNui<Estado>('nd:estado')) || {};
  } catch {
    return {};
  }
};

export const escribiendo = (si: boolean) => {
  if (conectado && !isEnvBrowser()) fetchNui('nd:escribir', si).catch(() => {});
};

const encaja = (nombre: string, patron: string) =>
  patron.endsWith('*') ? nombre.startsWith(patron.slice(0, -1)) : nombre === patron;

export const categoria = (nombre: string) => {
  const n = nombre.toLowerCase();
  for (const c in ficha.categorias) if (ficha.categorias[c].some((p) => encaja(n, p.toLowerCase()))) return c;
  if (n.startsWith('weapon_') || n.startsWith('ammo-') || n.startsWith('at_')) return 'armas';
  return 'otros';
};

export const rareza = (item: Slot) =>
  (item.metadata?.rareza as string) || ficha.rarezas[(item.name || '').toLowerCase()] || '';

export const etiqueta = (item: Slot) =>
  item.metadata?.label || (item.name && Items[item.name]?.label) || item.name || '';

// cada idioma dice cómo escribe los números
const region = () => T('region', 'es-ES');
export const numero = (n: number) => n.toLocaleString(region(), { useGrouping: 'always' as any });
export const kilos = (g: number) => (g / 1000).toLocaleString(region(), { maximumFractionDigits: 1 });
export const precio = (n: number, moneda?: string) =>
  !moneda || moneda === 'money' || moneda === 'black_money'
    ? `${numero(n)} ${Locale.$ || '$'}`
    : `${numero(n)} ${Items[moneda]?.label || moneda}`;
