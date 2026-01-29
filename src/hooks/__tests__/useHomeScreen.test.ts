import { renderHook, act, waitFor } from '@testing-library/react-native';
import { useHomeScreen } from '../useHomeScreen';
import {
  mockMovie,
  mockMovie2,
  mockApiResponse,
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

const mockGetMoviesByCategory = jest.fn();
const mockSearchMovies = jest.fn();

jest.mock('../../services/api', () => ({
  tmdbApi: {
    getMoviesByCategory: (...args: unknown[]) => mockGetMoviesByCategory(...args),
    searchMovies: (...args: unknown[]) => mockSearchMovies(...args),
  },
}));

const mockStore = createMockStore();

jest.mock('../../store/useAppStore', () => ({
  useAppStore: () => mockStore,
}));

describe('useHomeScreen', () => {
  beforeEach(() => {
    resetAllMocks();
    mockGetMoviesByCategory.mockClear();
    mockSearchMovies.mockClear();
    mockGetMoviesByCategory.mockResolvedValue(mockApiResponse);
    mockSearchMovies.mockResolvedValue(mockApiResponse);
  });

  describe('initial state', () => {
    it('should return initial state values', async () => {
      const { result } = renderHook(() => useHomeScreen());

      expect(result.current.movies).toEqual([]);
      expect(result.current.searchQuery).toBe('');
      expect(result.current.page).toBe(1);
      expect(result.current.totalPages).toBe(1);
      expect(result.current.isLoadingMore).toBe(false);
      expect(result.current.error).toBeNull();
    });

    it('should fetch movies on mount', async () => {
      renderHook(() => useHomeScreen());

      await waitFor(() => {
        expect(mockGetMoviesByCategory).toHaveBeenCalledWith('now_playing', 1);
      });
    });
  });

  describe('setSearchQuery', () => {
    it('should update search query', async () => {
      const { result } = renderHook(() => useHomeScreen());

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      act(() => {
        result.current.setSearchQuery('test query');
      });

      expect(result.current.searchQuery).toBe('test query');
    });
  });

  describe('handleSearch', () => {
    it('should search movies when search query is not empty', async () => {
      const { result } = renderHook(() => useHomeScreen());

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      act(() => {
        result.current.setSearchQuery('test');
      });

      await act(async () => {
        result.current.handleSearch();
      });

      await waitFor(() => {
        expect(mockSearchMovies).toHaveBeenCalledWith('test', 1);
      });
    });

    it('should not search when query is empty', async () => {
      const { result } = renderHook(() => useHomeScreen());

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      mockSearchMovies.mockClear();

      await act(async () => {
        result.current.handleSearch();
      });

      expect(mockSearchMovies).not.toHaveBeenCalled();
    });
  });

  describe('handleCategoryChange', () => {
    it('should call setSelectedCategory with new value', async () => {
      const { result } = renderHook(() => useHomeScreen());

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      act(() => {
        result.current.handleCategoryChange('upcoming');
      });

      expect(mockStore.setSelectedCategory).toHaveBeenCalledWith('upcoming');
    });

    it('should clear search query when category changes', async () => {
      const { result } = renderHook(() => useHomeScreen());

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      act(() => {
        result.current.setSearchQuery('test');
      });

      act(() => {
        result.current.handleCategoryChange('popular');
      });

      expect(result.current.searchQuery).toBe('');
    });
  });

  describe('handleSortChange', () => {
    it('should call setSelectedSortOption with new value', async () => {
      const { result } = renderHook(() => useHomeScreen());

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      act(() => {
        result.current.handleSortChange('alphabetical');
      });

      expect(mockStore.setSelectedSortOption).toHaveBeenCalledWith('alphabetical');
    });
  });

  describe('handleMoviePress', () => {
    it('should navigate to Details screen with movieId', async () => {
      const { result } = renderHook(() => useHomeScreen());

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      act(() => {
        result.current.handleMoviePress(123);
      });

      expect(mockNavigation.navigate).toHaveBeenCalledWith('Details', { movieId: 123 });
    });
  });

  describe('handleLoadMore', () => {
    it('should fetch more movies when there are more pages', async () => {
      const { result } = renderHook(() => useHomeScreen());

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      // Simulate having more pages
      await waitFor(() => {
        expect(result.current.totalPages).toBe(5);
      });

      mockGetMoviesByCategory.mockClear();

      await act(async () => {
        result.current.handleLoadMore();
      });

      await waitFor(() => {
        expect(mockGetMoviesByCategory).toHaveBeenCalledWith('now_playing', 2);
      });
    });
  });

  describe('handleRetry', () => {
    it('should refetch movies', async () => {
      const { result } = renderHook(() => useHomeScreen());

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      mockGetMoviesByCategory.mockClear();

      await act(async () => {
        result.current.handleRetry();
      });

      await waitFor(() => {
        expect(mockGetMoviesByCategory).toHaveBeenCalled();
      });
    });
  });

  describe('error handling', () => {
    it('should set error when API fails', async () => {
      mockGetMoviesByCategory.mockRejectedValueOnce(new Error('API Error'));

      const { result } = renderHook(() => useHomeScreen());

      await waitFor(() => {
        expect(result.current.error).toBe('home.failedToLoadMovies');
      });
    });
  });

  describe('sorting', () => {
    it('should sort movies by rating (default)', async () => {
      const highRatedMovie = { ...mockMovie, vote_average: 9.0 };
      const lowRatedMovie = { ...mockMovie2, vote_average: 6.0 };

      mockGetMoviesByCategory.mockResolvedValueOnce({
        ...mockApiResponse,
        results: [lowRatedMovie, highRatedMovie],
      });

      const { result } = renderHook(() => useHomeScreen());

      await waitFor(() => {
        expect(result.current.movies.length).toBe(2);
      });

      // With rating sort (desc), higher rated should come first
      expect(result.current.movies[0].vote_average).toBeGreaterThanOrEqual(
        result.current.movies[1].vote_average
      );
    });
  });
});
