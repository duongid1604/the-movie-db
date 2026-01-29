import { renderHook, act, waitFor } from '@testing-library/react-native';
import { useDetailsScreen } from '../useDetailsScreen';
import {
  mockMovieDetails,
  mockCredits,
  mockApiResponse,
  mockNavigation,
  mockT,
  createMockStore,
  resetAllMocks,
} from './testUtils';

// Mock dependencies
jest.mock('@react-navigation/native', () => ({
  useNavigation: () => mockNavigation,
  useRoute: () => ({
    params: { movieId: 123 },
  }),
}));

jest.mock('react-i18next', () => ({
  useTranslation: () => ({ t: mockT }),
}));

const mockGetMovieDetails = jest.fn();
const mockGetMovieCredits = jest.fn();
const mockGetRecommendedMovies = jest.fn();

jest.mock('../../services/api', () => ({
  tmdbApi: {
    getMovieDetails: (...args: unknown[]) => mockGetMovieDetails(...args),
    getMovieCredits: (...args: unknown[]) => mockGetMovieCredits(...args),
    getRecommendedMovies: (...args: unknown[]) => mockGetRecommendedMovies(...args),
  },
}));

let mockStore = createMockStore();

jest.mock('../../store/useAppStore', () => ({
  useAppStore: () => mockStore,
}));

describe('useDetailsScreen', () => {
  beforeEach(() => {
    resetAllMocks();
    mockGetMovieDetails.mockClear();
    mockGetMovieCredits.mockClear();
    mockGetRecommendedMovies.mockClear();
    mockStore = createMockStore();

    mockGetMovieDetails.mockResolvedValue(mockMovieDetails);
    mockGetMovieCredits.mockResolvedValue(mockCredits);
    mockGetRecommendedMovies.mockResolvedValue(mockApiResponse);
  });

  describe('initial state and data fetching', () => {
    it('should return initial state values', () => {
      const { result } = renderHook(() => useDetailsScreen());

      expect(result.current.movieId).toBe(123);
      expect(result.current.isLoading).toBe(true);
      expect(result.current.error).toBeNull();
    });

    it('should fetch movie data on mount', async () => {
      renderHook(() => useDetailsScreen());

      await waitFor(() => {
        expect(mockGetMovieDetails).toHaveBeenCalledWith(123);
        expect(mockGetMovieCredits).toHaveBeenCalledWith(123);
        expect(mockGetRecommendedMovies).toHaveBeenCalledWith(123);
      });
    });

    it('should set movie details after fetching', async () => {
      const { result } = renderHook(() => useDetailsScreen());

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      expect(result.current.movieDetails).toEqual(mockMovieDetails);
      expect(result.current.credits).toEqual(mockCredits);
      expect(result.current.recommendations.length).toBeLessThanOrEqual(10);
    });
  });

  describe('error handling', () => {
    it('should set error when API fails', async () => {
      mockGetMovieDetails.mockRejectedValueOnce(new Error('API Error'));

      const { result } = renderHook(() => useDetailsScreen());

      await waitFor(() => {
        expect(result.current.error).toBe('details.failedToLoadDetails');
      });
    });
  });

  describe('getImageUrl', () => {
    it('should return full image URL when path is provided', async () => {
      const { result } = renderHook(() => useDetailsScreen());

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      const url = result.current.getImageUrl('/test.jpg', 'w500');
      expect(url).toBe('https://image.tmdb.org/t/p/w500/test.jpg');
    });

    it('should return null when path is null', async () => {
      const { result } = renderHook(() => useDetailsScreen());

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      const url = result.current.getImageUrl(null, 'w500');
      expect(url).toBeNull();
    });
  });

  describe('formatDate', () => {
    it('should format date correctly', async () => {
      const { result } = renderHook(() => useDetailsScreen());

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      const formatted = result.current.formatDate('2024-01-15');
      expect(formatted).toBe('15/01/2024');
    });

    it('should return TBA key for empty date', async () => {
      const { result } = renderHook(() => useDetailsScreen());

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      const formatted = result.current.formatDate('');
      expect(formatted).toBe('common.tba');
    });
  });

  describe('formatRuntime', () => {
    it('should format runtime correctly', async () => {
      const { result } = renderHook(() => useDetailsScreen());

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      const formatted = result.current.formatRuntime(125);
      expect(formatted).toBe('2h 5m');
    });

    it('should return N/A key for null runtime', async () => {
      const { result } = renderHook(() => useDetailsScreen());

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      const formatted = result.current.formatRuntime(null);
      expect(formatted).toBe('common.na');
    });
  });

  describe('getCertification', () => {
    it('should return US certification', async () => {
      const { result } = renderHook(() => useDetailsScreen());

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      const certification = result.current.getCertification();
      expect(certification).toBe('PG-13');
    });

    it('should return empty string when no movie details', async () => {
      mockGetMovieDetails.mockResolvedValueOnce(null);

      const { result } = renderHook(() => useDetailsScreen());

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      const certification = result.current.getCertification();
      expect(certification).toBe('');
    });
  });

  describe('getDirectorsAndWriters', () => {
    it('should return directors and writers from credits', async () => {
      const { result } = renderHook(() => useDetailsScreen());

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      const crew = result.current.getDirectorsAndWriters();
      expect(crew.length).toBe(2);
      expect(crew.some(m => m.job === 'Director')).toBe(true);
      expect(crew.some(m => m.job === 'Writer')).toBe(true);
    });

    it('should return empty array when no credits', async () => {
      mockGetMovieCredits.mockResolvedValueOnce(null);

      const { result } = renderHook(() => useDetailsScreen());

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      const crew = result.current.getDirectorsAndWriters();
      expect(crew).toEqual([]);
    });
  });

  describe('handleWatchlistToggle', () => {
    it('should add movie to watchlist when not in watchlist', async () => {
      mockStore = createMockStore({ isInWatchlist: jest.fn().mockReturnValue(false) });

      const { result } = renderHook(() => useDetailsScreen());

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      act(() => {
        result.current.handleWatchlistToggle();
      });

      expect(mockStore.addToWatchlist).toHaveBeenCalled();
    });

    it('should remove movie from watchlist when in watchlist', async () => {
      mockStore = createMockStore({ isInWatchlist: jest.fn().mockReturnValue(true) });

      const { result } = renderHook(() => useDetailsScreen());

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      act(() => {
        result.current.handleWatchlistToggle();
      });

      expect(mockStore.removeFromWatchlist).toHaveBeenCalledWith(123);
    });
  });

  describe('handleRecommendationPress', () => {
    it('should push to Details screen with new movieId', async () => {
      const { result } = renderHook(() => useDetailsScreen());

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      act(() => {
        result.current.handleRecommendationPress(456);
      });

      expect(mockNavigation.push).toHaveBeenCalledWith('Details', { movieId: 456 });
    });
  });

  describe('handleGoBack', () => {
    it('should call navigation.goBack', async () => {
      const { result } = renderHook(() => useDetailsScreen());

      await waitFor(() => {
        expect(result.current.isLoading).toBe(false);
      });

      act(() => {
        result.current.handleGoBack();
      });

      expect(mockNavigation.goBack).toHaveBeenCalled();
    });
  });

  describe('inWatchlist', () => {
    it('should reflect watchlist status', async () => {
      mockStore = createMockStore({ isInWatchlist: jest.fn().mockReturnValue(true) });

      const { result } = renderHook(() => useDetailsScreen());

      expect(result.current.inWatchlist).toBe(true);
    });
  });
});
