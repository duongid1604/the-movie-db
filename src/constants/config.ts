// API Configuration
// Note: In production, use environment variables
export const API_CONFIG = {
  BASE_URL: 'https://api.themoviedb.org/3',
  IMAGE_BASE_URL: 'https://image.tmdb.org/t/p',
  API_TOKEN:
    'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkOGRlN2QwZTNiNTBlNDQ4ZTZmNGY2YzVhMjI0NjhhNCIsIm5iZiI6MTc2OTYxMzk2MC45MDIwMDAyLCJzdWIiOiI2OTdhMmE4OGFmM2EyZGY1MzdjY2FmZjUiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.ahR24imc6kZtyHrlrKCXyfcdbGLOHj3GXk4rhtiSokk',
};

// Image sizes
export const IMAGE_SIZES = {
  POSTER: {
    SMALL: 'w185',
    MEDIUM: 'w342',
    LARGE: 'w500',
  },
  BACKDROP: {
    SMALL: 'w300',
    MEDIUM: 'w780',
    LARGE: 'w1280',
  },
  PROFILE: {
    SMALL: 'w45',
    MEDIUM: 'w185',
    LARGE: 'h632',
  },
};

// Categories
export const CATEGORIES = {
  NOW_PLAYING: 'now_playing',
  UPCOMING: 'upcoming',
  POPULAR: 'popular',
} as const;

// Category translation keys
export const CATEGORY_KEYS: Record<string, string> = {
  now_playing: 'categories.nowPlaying',
  upcoming: 'categories.upcoming',
  popular: 'categories.popular',
};

// Sort options
export const SORT_OPTIONS = {
  ALPHABETICAL: 'alphabetical',
  RATING: 'rating',
  RELEASE_DATE: 'release_date',
} as const;

// Sort translation keys
export const SORT_KEYS: Record<string, string> = {
  alphabetical: 'sort.alphabetical',
  rating: 'sort.rating',
  release_date: 'sort.releaseDate',
};

// Colors
export const COLORS = {
  PRIMARY: '#0d253f',
  SECONDARY: '#01b4e4',
  TERTIARY: '#90cea1',
  BACKGROUND: '#ffffff',
  TEXT_PRIMARY: '#000000',
  TEXT_SECONDARY: '#666666',
  TEXT_LIGHT: '#ffffff',
  BORDER: '#e0e0e0',
  ERROR: '#ff4444',
  CARD_BACKGROUND: '#f5f5f5',
  AVATAR: '#9b59b6',
  WARNING: '#f0c929',
  OVERLAY: 'rgba(0, 0, 0, 0.5)',
};
