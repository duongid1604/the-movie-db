import { renderHook, act } from '@testing-library/react-native';
import { useWatchlistScreen } from '../useWatchlistScreen';
import {
  mockMovie,
  mockMovie2,
  mockNavigation,
  mockT,
  createMockStore,
  resetAllMocks,
} from './testUtils';

// Mock dependencies
jest.mock('@react-navigation/native', () => ({
  useNavigation: () => mockNavigation,
}));

jest.mock('react-i18next', () => ({
  useTranslation: () => ({ t: mockT }),
}));

let mockStore = createMockStore();

jest.mock('../../store/useAppStore', () => ({
  useAppStore: () => mockStore,
}));

jest.mock('../../constants/config', () => ({
  SORT_OPTIONS: {
    ALPHABETICAL: 'alphabetical',
    RATING: 'rating',
    RELEASE_DATE: 'release_date',
  },
}));

describe('useWatchlistScreen', () => {
  beforeEach(() => {
    resetAllMocks();
    mockStore = createMockStore({
      watchlist: [mockMovie, mockMovie2],
      watchlistFilter: 'rating',
      watchlistOrder: 'desc',
    });
  });

  describe('initial state', () => {
    it('should return initial state values', () => {
      const { result } = renderHook(() => useWatchlistScreen());

      expect(result.current.watchlistFilter).toBe('rating');
      expect(result.current.watchlistOrder).toBe('desc');
      expect(result.current.isFilterOpen).toBe(false);
      expect(result.current.FILTER_OPTIONS).toHaveLength(3);
    });

    it('should return sorted watchlist', () => {
      const { result } = renderHook(() => useWatchlistScreen());

      expect(result.current.sortedWatchlist).toHaveLength(2);
    });
  });

  describe('sortedWatchlist', () => {
    it('should sort by rating descending', () => {
      const highRatedMovie = { ...mockMovie, id: 1, vote_average: 9.0, title: 'Z Movie' };
      const lowRatedMovie = { ...mockMovie2, id: 2, vote_average: 6.0, title: 'A Movie' };

      mockStore = createMockStore({
        watchlist: [lowRatedMovie, highRatedMovie],
        watchlistFilter: 'rating',
        watchlistOrder: 'desc',
      });

      const { result } = renderHook(() => useWatchlistScreen());

      expect(result.current.sortedWatchlist[0].vote_average).toBe(9.0);
      expect(result.current.sortedWatchlist[1].vote_average).toBe(6.0);
    });

    it('should sort by rating ascending', () => {
      const highRatedMovie = { ...mockMovie, id: 1, vote_average: 9.0 };
      const lowRatedMovie = { ...mockMovie2, id: 2, vote_average: 6.0 };

      mockStore = createMockStore({
        watchlist: [highRatedMovie, lowRatedMovie],
        watchlistFilter: 'rating',
        watchlistOrder: 'asc',
      });

      const { result } = renderHook(() => useWatchlistScreen());

      expect(result.current.sortedWatchlist[0].vote_average).toBe(6.0);
      expect(result.current.sortedWatchlist[1].vote_average).toBe(9.0);
    });

    it('should sort alphabetically ascending', () => {
      const movieA = { ...mockMovie, id: 1, title: 'Alpha Movie' };
      const movieZ = { ...mockMovie2, id: 2, title: 'Zeta Movie' };

      mockStore = createMockStore({
        watchlist: [movieZ, movieA],
        watchlistFilter: 'alphabetical',
        watchlistOrder: 'asc',
      });

      const { result } = renderHook(() => useWatchlistScreen());

      expect(result.current.sortedWatchlist[0].title).toBe('Alpha Movie');
      expect(result.current.sortedWatchlist[1].title).toBe('Zeta Movie');
    });

    it('should sort alphabetically descending', () => {
      const movieA = { ...mockMovie, id: 1, title: 'Alpha Movie' };
      const movieZ = { ...mockMovie2, id: 2, title: 'Zeta Movie' };

      mockStore = createMockStore({
        watchlist: [movieA, movieZ],
        watchlistFilter: 'alphabetical',
        watchlistOrder: 'desc',
      });

      const { result } = renderHook(() => useWatchlistScreen());

      expect(result.current.sortedWatchlist[0].title).toBe('Zeta Movie');
      expect(result.current.sortedWatchlist[1].title).toBe('Alpha Movie');
    });

    it('should sort by release date ascending', () => {
      const olderMovie = { ...mockMovie, id: 1, release_date: '2020-01-01' };
      const newerMovie = { ...mockMovie2, id: 2, release_date: '2024-01-01' };

      mockStore = createMockStore({
        watchlist: [newerMovie, olderMovie],
        watchlistFilter: 'release_date',
        watchlistOrder: 'asc',
      });

      const { result } = renderHook(() => useWatchlistScreen());

      expect(result.current.sortedWatchlist[0].release_date).toBe('2020-01-01');
      expect(result.current.sortedWatchlist[1].release_date).toBe('2024-01-01');
    });

    it('should sort by release date descending', () => {
      const olderMovie = { ...mockMovie, id: 1, release_date: '2020-01-01' };
      const newerMovie = { ...mockMovie2, id: 2, release_date: '2024-01-01' };

      mockStore = createMockStore({
        watchlist: [olderMovie, newerMovie],
        watchlistFilter: 'release_date',
        watchlistOrder: 'desc',
      });

      const { result } = renderHook(() => useWatchlistScreen());

      expect(result.current.sortedWatchlist[0].release_date).toBe('2024-01-01');
      expect(result.current.sortedWatchlist[1].release_date).toBe('2020-01-01');
    });
  });

  describe('handleMoviePress', () => {
    it('should navigate to Details screen with movieId', () => {
      const { result } = renderHook(() => useWatchlistScreen());

      act(() => {
        result.current.handleMoviePress(123);
      });

      expect(mockNavigation.navigate).toHaveBeenCalledWith('Details', { movieId: 123 });
    });
  });

  describe('handleRemove', () => {
    it('should call removeFromWatchlist with movieId', () => {
      const { result } = renderHook(() => useWatchlistScreen());

      act(() => {
        result.current.handleRemove(123);
      });

      expect(mockStore.removeFromWatchlist).toHaveBeenCalledWith(123);
    });
  });

  describe('handleFilterSelect', () => {
    it('should call setWatchlistFilter and close modal', () => {
      const { result } = renderHook(() => useWatchlistScreen());

      // Open the filter modal first
      act(() => {
        result.current.openFilterModal();
      });

      expect(result.current.isFilterOpen).toBe(true);

      act(() => {
        result.current.handleFilterSelect('alphabetical');
      });

      expect(mockStore.setWatchlistFilter).toHaveBeenCalledWith('alphabetical');
      expect(result.current.isFilterOpen).toBe(false);
    });
  });

  describe('toggleOrder', () => {
    it('should toggle order from desc to asc', () => {
      mockStore = createMockStore({ watchlistOrder: 'desc' });

      const { result } = renderHook(() => useWatchlistScreen());

      act(() => {
        result.current.toggleOrder();
      });

      expect(mockStore.setWatchlistOrder).toHaveBeenCalledWith('asc');
    });

    it('should toggle order from asc to desc', () => {
      mockStore = createMockStore({ watchlistOrder: 'asc' });

      const { result } = renderHook(() => useWatchlistScreen());

      act(() => {
        result.current.toggleOrder();
      });

      expect(mockStore.setWatchlistOrder).toHaveBeenCalledWith('desc');
    });
  });

  describe('getSelectedFilterLabel', () => {
    it('should return translated label for current filter', () => {
      mockStore = createMockStore({ watchlistFilter: 'alphabetical' });

      const { result } = renderHook(() => useWatchlistScreen());

      const label = result.current.getSelectedFilterLabel();
      expect(mockT).toHaveBeenCalledWith('filter.alphabeticalOrder');
      expect(label).toBe('filter.alphabeticalOrder');
    });

    it('should return rating label as default', () => {
      mockStore = createMockStore({ watchlistFilter: 'unknown_filter' as any });

      const { result } = renderHook(() => useWatchlistScreen());

      const label = result.current.getSelectedFilterLabel();
      expect(label).toBe('filter.rating');
    });
  });

  describe('filter modal controls', () => {
    it('should open filter modal', () => {
      const { result } = renderHook(() => useWatchlistScreen());

      expect(result.current.isFilterOpen).toBe(false);

      act(() => {
        result.current.openFilterModal();
      });

      expect(result.current.isFilterOpen).toBe(true);
    });

    it('should close filter modal', () => {
      const { result } = renderHook(() => useWatchlistScreen());

      act(() => {
        result.current.openFilterModal();
      });

      expect(result.current.isFilterOpen).toBe(true);

      act(() => {
        result.current.closeFilterModal();
      });

      expect(result.current.isFilterOpen).toBe(false);
    });
  });

  describe('handleGoBack', () => {
    it('should call navigation.goBack', () => {
      const { result } = renderHook(() => useWatchlistScreen());

      act(() => {
        result.current.handleGoBack();
      });

      expect(mockNavigation.goBack).toHaveBeenCalled();
    });
  });

  describe('FILTER_OPTIONS', () => {
    it('should have correct filter options', () => {
      const { result } = renderHook(() => useWatchlistScreen());

      expect(result.current.FILTER_OPTIONS).toEqual([
        { labelKey: 'filter.alphabeticalOrder', value: 'alphabetical' },
        { labelKey: 'filter.rating', value: 'rating' },
        { labelKey: 'filter.releaseDate', value: 'release_date' },
      ]);
    });
  });

  describe('empty watchlist', () => {
    it('should return empty array when watchlist is empty', () => {
      mockStore = createMockStore({ watchlist: [] });

      const { result } = renderHook(() => useWatchlistScreen());

      expect(result.current.sortedWatchlist).toEqual([]);
    });
  });
});
