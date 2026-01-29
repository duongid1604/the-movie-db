import { useState, useEffect, useCallback } from 'react';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';

import {
  MovieDetails,
  Credits,
  CrewMember,
  Movie,
  RootStackParamList,
} from '../types';
import { tmdbApi } from '../services/api';
import { useAppStore } from '../store/useAppStore';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
type DetailsRouteProp = RouteProp<RootStackParamList, 'Details'>;

export const useDetailsScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<DetailsRouteProp>();
  const { t } = useTranslation();
  const { movieId } = route.params;

  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useAppStore();

  const [movieDetails, setMovieDetails] = useState<MovieDetails | null>(null);
  const [credits, setCredits] = useState<Credits | null>(null);
  const [recommendations, setRecommendations] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const inWatchlist = isInWatchlist(movieId);

  const fetchMovieData = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      const [detailsResponse, creditsResponse, recommendationsResponse] =
        await Promise.all([
          tmdbApi.getMovieDetails(movieId),
          tmdbApi.getMovieCredits(movieId),
          tmdbApi.getRecommendedMovies(movieId),
        ]);

      setMovieDetails(detailsResponse);
      setCredits(creditsResponse);
      setRecommendations(recommendationsResponse.results.slice(0, 10));
    } catch (err) {
      setError(t('details.failedToLoadDetails'));
      console.error('Error fetching movie details:', err);
    } finally {
      setIsLoading(false);
    }
  }, [movieId, t]);

  useEffect(() => {
    fetchMovieData();
  }, [fetchMovieData]);

  const getImageUrl = useCallback(
    (path: string | null, size: string): string | null => {
      if (!path) return null;
      return `https://image.tmdb.org/t/p/${size}${path}`;
    },
    [],
  );

  const formatDate = useCallback(
    (dateString: string): string => {
      if (!dateString) return t('common.tba');
      const date = new Date(dateString);
      return date.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      });
    },
    [t],
  );

  const formatRuntime = useCallback(
    (minutes: number | null): string => {
      if (!minutes) return t('common.na');
      const hours = Math.floor(minutes / 60);
      const mins = minutes % 60;
      return `${hours}h ${mins}m`;
    },
    [t],
  );

  const getCertification = useCallback((): string => {
    if (!movieDetails?.release_dates?.results) return '';
    const usRelease = movieDetails.release_dates.results.find(
      r => r.iso_3166_1 === 'US',
    );
    if (usRelease && usRelease.release_dates.length > 0) {
      const cert = usRelease.release_dates.find(rd => rd.certification);
      return cert?.certification || '';
    }
    return '';
  }, [movieDetails]);

  const getDirectorsAndWriters = useCallback((): CrewMember[] => {
    if (!credits) return [];
    return credits.crew.filter(
      member => member.job === 'Director' || member.job === 'Writer',
    );
  }, [credits]);

  const handleWatchlistToggle = useCallback(() => {
    if (!movieDetails) return;

    const movieForWatchlist: Movie = {
      id: movieDetails.id,
      title: movieDetails.title,
      overview: movieDetails.overview,
      poster_path: movieDetails.poster_path,
      backdrop_path: movieDetails.backdrop_path,
      release_date: movieDetails.release_date,
      vote_average: movieDetails.vote_average,
      vote_count: movieDetails.vote_count,
      genre_ids: movieDetails.genres.map(g => g.id),
      popularity: movieDetails.popularity,
      original_language: movieDetails.original_language,
      adult: movieDetails.adult,
    };

    if (inWatchlist) {
      removeFromWatchlist(movieId);
    } else {
      addToWatchlist(movieForWatchlist);
    }
  }, [
    movieDetails,
    inWatchlist,
    movieId,
    addToWatchlist,
    removeFromWatchlist,
  ]);

  const handleRecommendationPress = useCallback(
    (id: number) => {
      navigation.push('Details', { movieId: id });
    },
    [navigation],
  );

  const handleGoBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  return {
    // State
    movieId,
    movieDetails,
    credits,
    recommendations,
    isLoading,
    error,
    inWatchlist,

    // Helpers
    getImageUrl,
    formatDate,
    formatRuntime,
    getCertification,
    getDirectorsAndWriters,

    // Actions
    fetchMovieData,
    handleWatchlistToggle,
    handleRecommendationPress,
    handleGoBack,
  };
};
