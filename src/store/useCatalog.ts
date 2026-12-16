import { create } from "zustand";
export interface CatalogState {
  id: string | null;
  fav: string[];
  addFavorite: (id: string) => void;
  setCurrent: (id: string) => void;
}
export const useCatalog = create<CatalogState>((set, get) => ({
  id: null,
  fav: [],
  addFavorite: (id: string) => {
    set((state) => {
      if (state.fav.includes(id)) {
        return { fav: [...state.fav.filter(f => f !== id)]}
      }
      return { fav: [...state.fav, id]}
    });
    localStorage.setItem('favorite', JSON.stringify(get().fav))

  },
  setCurrent: (id: string) => {
    set((state) => {
      return { id }
    } )
  },
 
}));
