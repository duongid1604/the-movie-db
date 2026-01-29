// Movie types
export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  vote_count: number;
  genre_ids: number[];
  popularity: number;
  original_language: string;
  adult: boolean;
}

export interface MovieDetails extends Movie {
  runtime: number | null;
  status: string;
  tagline: string;
  genres: Genre[];
  production_companies: ProductionCompany[];
  budget: number;
  revenue: number;
  homepage: string | null;
  imdb_id: string | null;
  release_dates?: {
    results: ReleaseDateResult[];
  };
}

export interface Genre {
  id: number;
  name: string;
}

export interface ProductionCompany {
  id: number;
  name: string;
  logo_path: string | null;
  origin_country: string;
}

export interface ReleaseDateResult {
  iso_3166_1: string;
  release_dates: ReleaseDate[];
}

export interface ReleaseDate {
  certification: string;
  release_date: string;
  type: number;
}

// Credits types
export interface Credits {
  id: number;
  cast: CastMember[];
  crew: CrewMember[];
}

export interface CastMember {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
  order: number;
}

export interface CrewMember {
  id: number;
  name: string;
  job: string;
  department: string;
  profile_path: string | null;
}

// API response types
export interface MovieListResponse {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
}

// Account types
export interface AccountDetails {
  id: number;
  name: string;
  username: string;
  avatar: {
    gravatar: {
      hash: string;
    };
    tmdb: {
      avatar_path: string | null;
    };
  };
}

// Category type
export type Category = 'now_playing' | 'upcoming' | 'popular';

// Sort type
export type SortOption = 'alphabetical' | 'rating' | 'release_date';

// Sort order
export type SortOrder = 'asc' | 'desc';

// Navigation types
export type RootStackParamList = {
  MainTabs: undefined;
  Details: { movieId: number };
};

export type TabParamList = {
  Home: undefined;
  Watchlist: undefined;
};
