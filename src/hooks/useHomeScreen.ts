import { useState, useEffect, useCallback } from 'react';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';

import { Movie, Category, SortOption, RootStackParamList } from '../types';
import { tmdbApi } from '../services/api';
import { useAppStore } from '../store/useAppStore';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const useHomeScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const { t } = useTranslation();

  const {
    selectedCategory,
    setSelectedCategory,
    selectedSortOption,
    setSelectedSortOption,
  } = useAppStore();

  const [movies, setMovies] = useState<Movie[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  const sortMovies = useCallback(
    (movieList: Movie[]): Movie[] => {
      const sorted = [...movieList];
      switch (selectedSortOption) {
        case 'alphabetical':
          sorted.sort((a, b) => a.title.localeCompare(b.title));
          break;
        case 'rating':
          sorted.sort((a, b) => b.vote_average - a.vote_average);
          break;
        case 'release_date':
          sorted.sort(
            (a, b) =>
              new Date(b.release_date).getTime() -
              new Date(a.release_date).getTime(),
          );
          break;
      }
      return sorted;
    },
    [selectedSortOption],
  );

  const fetchMovies = useCallback(
    async (pageNum: number = 1, append: boolean = false) => {            
      try {
        if (pageNum === 1) {
          setIsLoading(true);
        } else {
          setIsLoadingMore(true);
        }
        setError(null);

        let response;
        if (searchQuery.trim()) {
          response = await tmdbApi.searchMovies(searchQuery.trim(), pageNum);
        } else {
          response = await tmdbApi.getMoviesByCategory(
            selectedCategory,
            pageNum,
          );
        }

        const sortedMovies = sortMovies(response.results);

        if (append) {
          setMovies(prev => [...prev, ...sortedMovies]);
        } else {
          setMovies(sortedMovies);
        }
        setTotalPages(response.total_pages);
        setPage(pageNum);
      } catch (err) {
        setError(t('home.failedToLoadMovies'));
        console.error('Error fetching movies:', err);
      } finally {
        setIsLoading(false);
        setIsLoadingMore(false);
      }
    },
    [selectedCategory, searchQuery, sortMovies, t],
  );

  const fetchCategoryMovies = useCallback(
    async (pageNum: number = 1, append: boolean = false) => {
      try {
        if (pageNum === 1) {
          setIsLoading(true);
        } else {
          setIsLoadingMore(true);
        }
        setError(null);

        const response = await tmdbApi.getMoviesByCategory(
          selectedCategory,
          pageNum,
        );

        const sortedMovies = sortMovies(response.results);

        if (append) {
          setMovies(prev => [...prev, ...sortedMovies]);
        } else {
          setMovies(sortedMovies);
        }
        setTotalPages(response.total_pages);
        setPage(pageNum);
      } catch (err) {
        setError(t('home.failedToLoadMovies'));
        console.error('Error fetching movies:', err);
      } finally {
        setIsLoading(false);
        setIsLoadingMore(false);
      }
    },
    [selectedCategory, sortMovies, t],
  );

  useEffect(() => {    
    fetchMovies(1, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCategory]);

  useEffect(() => {
    setMovies(prev => (prev.length > 0 ? sortMovies(prev) : prev));
  }, [sortMovies]);

  // Restore list when search is cleared
  useEffect(() => {
    if (searchQuery === '') {
      fetchCategoryMovies(1, false);
    }
  }, [searchQuery, fetchCategoryMovies]);

  const handleSearch = useCallback(() => {    
    if (searchQuery.trim()) {
      setPage(1);
      fetchMovies(1, false);
    }
  }, [fetchMovies, searchQuery]);

  const handleLoadMore = useCallback(() => {
    if (!isLoadingMore && page < totalPages) {
      fetchMovies(page + 1, true);
    }
  }, [isLoadingMore, page, totalPages, fetchMovies]);

  const handleCategoryChange = useCallback(
    (value: string) => {
      setSelectedCategory(value as Category);
      setSearchQuery('');
      setPage(1);
    },
    [setSelectedCategory],
  );

  const handleSortChange = useCallback(
    (value: string) => {
      setSelectedSortOption(value as SortOption);
    },
    [setSelectedSortOption],
  );

  const handleMoviePress = useCallback(
    (movieId: number) => {
      navigation.navigate('Details', { movieId });
    },
    [navigation],
  );

  const handleRetry = useCallback(() => {
    fetchMovies(1);
  }, [fetchMovies]);

  return {
    // State
    movies,
    searchQuery,
    isLoading,
    error,
    page,
    totalPages,
    isLoadingMore,
    selectedCategory,
    selectedSortOption,

    // Actions
    setSearchQuery,
    handleSearch,
    handleLoadMore,
    handleCategoryChange,
    handleSortChange,
    handleMoviePress,
    handleRetry,
  };
};
