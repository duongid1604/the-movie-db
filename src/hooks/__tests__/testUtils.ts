// Mock data for tests
export const mockMovie = {
  id: 1,
  title: 'Test Movie',
  overview: 'Test overview',
  poster_path: '/test.jpg',
  backdrop_path: '/backdrop.jpg',
  release_date: '2024-01-15',
  vote_average: 8.5,
  vote_count: 1000,
  genre_ids: [28, 12],
  popularity: 100,
  original_language: 'en',
  adult: false,
};

export const mockMovie2 = {
  id: 2,
  title: 'Another Movie',
  overview: 'Another overview',
  poster_path: '/test2.jpg',
  backdrop_path: '/backdrop2.jpg',
  release_date: '2023-06-20',
  vote_average: 7.0,
  vote_count: 500,
  genre_ids: [35],
  popularity: 80,
  original_language: 'en',
  adult: false,
};

export const mockMovieDetails = {
  ...mockMovie,
  genres: [{ id: 28, name: 'Action' }, { id: 12, name: 'Adventure' }],
  runtime: 120,
  status: 'Released',
  tagline: 'Test tagline',
  release_dates: {
    results: [
      {
        iso_3166_1: 'US',
        release_dates: [{ certification: 'PG-13' }],
      },
    ],
  },
};

export const mockCredits = {
  cast: [
    { id: 1, name: 'Actor 1', character: 'Character 1', profile_path: '/actor1.jpg' },
    { id: 2, name: 'Actor 2', character: 'Character 2', profile_path: '/actor2.jpg' },
  ],
  crew: [
    { id: 3, name: 'Director Name', job: 'Director', profile_path: '/director.jpg' },
    { id: 4, name: 'Writer Name', job: 'Writer', profile_path: '/writer.jpg' },
  ],
};

export const mockApiResponse = {
  results: [mockMovie, mockMovie2],
  total_pages: 5,
  total_results: 100,
  page: 1,
};

// Mock navigation
export const mockNavigate = jest.fn();
export const mockGoBack = jest.fn();
export const mockPush = jest.fn();

export const mockNavigation = {
  navigate: mockNavigate,
  goBack: mockGoBack,
  push: mockPush,
};

// Mock translation function
export const mockT = jest.fn((key: string) => key);

// Mock store state
export const createMockStore = (overrides = {}) => ({
  selectedCategory: 'now_playing' as const,
  setSelectedCategory: jest.fn(),
  selectedSortOption: 'rating' as const,
  setSelectedSortOption: jest.fn(),
  watchlist: [] as typeof mockMovie[],
  addToWatchlist: jest.fn(),
  removeFromWatchlist: jest.fn(),
  isInWatchlist: jest.fn().mockReturnValue(false),
  watchlistFilter: 'rating' as const,
  setWatchlistFilter: jest.fn(),
  watchlistOrder: 'desc' as const,
  setWatchlistOrder: jest.fn(),
  ...overrides,
});

// Reset all mocks
export const resetAllMocks = () => {
  mockNavigate.mockClear();
  mockGoBack.mockClear();
  mockPush.mockClear();
  mockT.mockClear();
};
