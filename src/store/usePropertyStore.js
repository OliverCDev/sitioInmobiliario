
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const usePropertyStore = create(
  persist(
    (set, get) => ({
      favorites: [],
      filters: {
        operationType: 'all',
        propertyType: 'all',
        priceRange: [0, 1000000],
        location: ''
      },
      
      addToFavorites: (propertyId) => {
        const { favorites } = get();
        if (!favorites.includes(propertyId)) {
          set({ favorites: [...favorites, propertyId] });
        }
      },
      
      removeFromFavorites: (propertyId) => {
        set({ favorites: get().favorites.filter(id => id !== propertyId) });
      },
      
      toggleFavorite: (propertyId) => {
        const { favorites } = get();
        if (favorites.includes(propertyId)) {
          get().removeFromFavorites(propertyId);
        } else {
          get().addToFavorites(propertyId);
        }
      },
      
      isFavorite: (propertyId) => {
        return get().favorites.includes(propertyId);
      },
      
      setFilters: (newFilters) => {
        set({ filters: { ...get().filters, ...newFilters } });
      },
      
      resetFilters: () => {
        set({
          filters: {
            operationType: 'all',
            propertyType: 'all',
            priceRange: [0, 1000000],
            location: ''
          }
        });
      }
    }),
    {
      name: 'property-storage'
    }
  )
);

export default usePropertyStore;
