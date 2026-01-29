import axios, { AxiosInstance } from 'axios';
import { API_CONFIG } from '../constants/config';
import {
  MovieDetails,
  MovieListResponse,
  Credits,
  Category,
} from '../types';

class TMDBApi {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_CONFIG.BASE_URL,
      headers: {
        Authorization: `Bearer ${API_CONFIG.API_TOKEN}`,
        'Content-Type': 'application/json',
      },
    });
  }

  // Get movies by category
  async getMoviesByCategory(
    category: Category,
    page: number = 1,
  ): Promise<MovieListResponse> {
    const response = await this.client.get<MovieListResponse>(
      `/movie/${category}`,
      {
        params: { page },
      },
    );
    return response.data;
  }

  // Search movies
  async searchMovies(
    query: string,
    page: number = 1,
  ): Promise<MovieListResponse> {
    const response = await this.client.get<MovieListResponse>('/search/movie', {
      params: { query, page },
    });
    return response.data;
  }

  // Get movie details with release dates for certification
  async getMovieDetails(movieId: number): Promise<MovieDetails> {
    const response = await this.client.get<MovieDetails>(`/movie/${movieId}`, {
      params: {
        append_to_response: 'release_dates',
      },
    });
    return response.data;
  }

  // Get movie credits
  async getMovieCredits(movieId: number): Promise<Credits> {
    const response = await this.client.get<Credits>(
      `/movie/${movieId}/credits`,
    );
    return response.data;
  }

  // Get recommended movies
  async getRecommendedMovies(
    movieId: number,
    page: number = 1,
  ): Promise<MovieListResponse> {
    const response = await this.client.get<MovieListResponse>(
      `/movie/${movieId}/recommendations`,
      {
        params: { page },
      },
    );
    return response.data;
  }

  // Helper to build image URL
  static getImageUrl(
    path: string | null,
    size: string = 'w500',
  ): string | null {
    if (!path) return null;
    return `${API_CONFIG.IMAGE_BASE_URL}/${size}${path}`;
  }
}

export const tmdbApi = new TMDBApi();
export default tmdbApi;
