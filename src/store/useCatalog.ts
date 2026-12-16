import { create } from "zustand";
export interface CatalogState {
  id: string | null;
  fav: string[];
  addFavorite: (id: string) => void;
  setCurrent: (id: string | null) => void;
}
export const useCatalog = create<CatalogState>((set, get) => {
  const getFav = () => {
    try {
      const parsed = JSON.parse(localStorage.getItem("favorite") ?? "[]");

      if (Array.isArray(parsed)) {
        return parsed;
      } else {
        return [];
      }
    } catch (error) {
      console.log(error);
      return [];
    }
  };

  return {
    id: null,
    fav: getFav(),
    addFavorite: (id: string) => {
      set((state) => {
        if (state.fav.includes(id)) {
          return { fav: [...state.fav.filter((f) => f !== id)] };
        }
        return { fav: [...state.fav, id] };
      });
      try {
        localStorage.setItem("favorite", JSON.stringify(get().fav));
      } catch (error) {
        console.error(error);
      }
    },
    setCurrent: (id: string | null) => {
      set(() => {
        return { id };
      });
    },
  };
});
