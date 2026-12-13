import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useFavoritesStore = create(
  persist(
    (set) => (
      {
        ids: [],
        toggle: (id) => set((state) => (
          {
            ids: state.ids.includes(id)
              ? state.ids.filter((item) => item !== id)
              : [...state.ids, id],
          }
        )),
        remove: (id) => set((state) => (
          {
            ids: state.ids.filter((item) => item !== id),
          }
        )),
        clear: () => set({ ids: [] }),
      }
    ),
    { name: 'movies-favorites' }
  )
);
