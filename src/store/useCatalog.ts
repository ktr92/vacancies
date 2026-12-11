import { create } from "zustand";
export interface CatalogState {
  id: string | null;
  fav: string[];
}
export const useCatalog = create<CatalogState>((set) => ({
  id: null,
  fav: []
}));
