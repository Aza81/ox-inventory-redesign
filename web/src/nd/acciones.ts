import { store } from '../store';
import { DragSource, Slot, SlotWithItem } from '../typings';
import { Items } from '../store/items';
import { findAvailableSlot, isSlotWithItem } from '../helpers';
import { onDrop } from '../dnd/onDrop';
import { validateMove } from '../thunks/validateItems';
import { buyItem } from '../thunks/buyItem';
import { onCraft } from '../dnd/onCraft';

export const tirar = (origen: DragSource) => {
  if (origen.inventory !== 'player') return;
  const { inventory: s } = store.getState();
  if (['drop', 'newdrop'].includes(s.rightInventory.type)) return onDrop(origen);
  const hueco = s.leftInventory.items[origen.item.slot - 1];
  if (!isSlotWithItem(hueco) || s.rightInventory.id === hueco.metadata?.container) return;
  const tiene = hueco.count || 1;
  const count =
    s.shiftPressed && tiene > 1 ? Math.floor(tiene / 2) : s.itemAmount ? Math.min(s.itemAmount, tiene) : tiene;
  store.dispatch(
    validateMove({ fromSlot: hueco.slot, fromType: 'player', toSlot: 1, toType: 'newdrop', count })
  );
};

const espera = (ms: number) => new Promise((k) => setTimeout(k, ms));

export const huecoLibre = (item: Slot) => {
  const datos = Items[item.name!];
  const suelo = store.getState().inventory.leftInventory.items;
  return datos ? findAvailableSlot(item, datos, suelo) : suelo.find((x) => x.name === undefined);
};

export const comprar = async (lineas: { item: SlotWithItem; n: number }[], pagado: (slot: number, n: number) => void) => {
  for (const { item, n } of lineas) {
    const junto = Items[item.name]?.stack !== false;
    for (let i = 0; i < (junto ? 1 : n); i++) {
      const hueco = huecoLibre(item);
      if (!hueco) return false;
      const count = junto ? n : 1;
      const r = await store.dispatch(
        buyItem({ fromSlot: item.slot, fromType: 'shop', toSlot: hueco.slot, toType: 'player', count })
      );
      if (r.meta.requestStatus !== 'fulfilled') return false;
      pagado(item.slot, count);
      await espera(160);
    }
  }
  return true;
};

export const fabricar = (item: SlotWithItem) => {
  const hueco = huecoLibre(item);
  if (hueco)
    onCraft(
      { item: { name: item.name, slot: item.slot }, inventory: 'crafting' },
      { item: { slot: hueco.slot }, inventory: 'player' }
    );
};
