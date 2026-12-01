//definire numero di elementi selezionati
//gestire la visione di foto in una sezione di 3 photo a riga
//x homebody

import type { Card } from "../components/type"


export const rowalizer = (array: Card[], item_per_row = 4): Card[][] => {
    //arrotonda numro pagine e photo
  const rowsNumber = Math.ceil(array.length / item_per_row)

  return Array.from({ length: rowsNumber }, (_, num) => {
    const start = num * item_per_row
    const end = start + item_per_row

    return array.slice(start, end)
  })
} 



export const getItemFromLocalStorage = (key:string) => {
  const item = localStorage.getItem(key);
//se è nullo ritorna parse
  if (item !== null) {
    return JSON.parse(item);
  }
  return null;
};

export const setLocalStorageItem = (key: string, item: unknown) => {
  localStorage.setItem(key, JSON.stringify(item));
}
