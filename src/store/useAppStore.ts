import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Movie, Category, SortOption, SortOrder } from '../types';
import { CATEGORIES, SORT_OPTIONS } from '../constants/config';

interface AppState {
  // Category preference
  selectedCategory: Category;
  setSelectedCategory: (category: Category) => void;

  // Sort preference
  selectedSortOption: SortOption;
  setSelectedSortOption: (sortOption: SortOption) => void;

  // Sort order
  sortOrder: SortOrder;
  setSortOrder: (order: SortOrder) => void;

  // Watchlist
  watchlist: Movie[];
  addToWatchlist: (movie: Movie) => void;
  removeFromWatchlist: (movieId: number) => void;
  isInWatchlist: (movieId: number) => boolean;

  // Watchlist filter
  watchlistFilter: SortOption;
  setWatchlistFilter: (filter: SortOption) => void;
  watchlistOrder: SortOrder;
  setWatchlistOrder: (order: SortOrder) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Category - default to 'now_playing'
      selectedCategory: CATEGORIES.NOW_PLAYING as Category,
      setSelectedCategory: (category: Category) =>
        set({ selectedCategory: category }),

      // Sort option - default to 'alphabetical'
      selectedSortOption: SORT_OPTIONS.ALPHABETICAL as SortOption,
      setSelectedSortOption: (sortOption: SortOption) =>
        set({ selectedSortOption: sortOption }),

      // Sort order - default to 'asc'
      sortOrder: 'asc' as SortOrder,
      setSortOrder: (order: SortOrder) => set({ sortOrder: order }),

      // Watchlist
      watchlist: [],
      addToWatchlist: (movie: Movie) =>
        set(state => {
          if (state.watchlist.some(m => m.id === movie.id)) {
            return state;
          }
          return { watchlist: [...state.watchlist, movie] };
        }),
      removeFromWatchlist: (movieId: number) =>
        set(state => ({
          watchlist: state.watchlist.filter(m => m.id !== movieId),
        })),
      isInWatchlist: (movieId: number) =>
        get().watchlist.some(m => m.id === movieId),

      // Watchlist filter
      watchlistFilter: SORT_OPTIONS.RATING as SortOption,
      setWatchlistFilter: (filter: SortOption) =>
        set({ watchlistFilter: filter }),
      watchlistOrder: 'asc' as SortOrder,
      setWatchlistOrder: (order: SortOrder) => set({ watchlistOrder: order }),
    }),
    {
      name: 'movie-app-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: state => ({
        selectedCategory: state.selectedCategory,
        selectedSortOption: state.selectedSortOption,
        sortOrder: state.sortOrder,
        watchlist: state.watchlist,
        watchlistFilter: state.watchlistFilter,
        watchlistOrder: state.watchlistOrder,
      }),
    },
  ),
);
