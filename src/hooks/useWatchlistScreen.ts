import { useMemo, useState, useCallback } from 'react';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useTranslation } from 'react-i18next';

import { SortOption, RootStackParamList } from '../types';
import { useAppStore } from '../store/useAppStore';
import { SORT_OPTIONS } from '../constants/config';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const FILTER_OPTIONS = [
  { labelKey: 'filter.alphabeticalOrder', value: SORT_OPTIONS.ALPHABETICAL },
  { labelKey: 'filter.rating', value: SORT_OPTIONS.RATING },
  { labelKey: 'filter.releaseDate', value: SORT_OPTIONS.RELEASE_DATE },
];

export const useWatchlistScreen = () => {
  const navigation = useNavigation<NavigationProp>();
  const { t } = useTranslation();

  const {
    watchlist,
    removeFromWatchlist,
    watchlistFilter,
    setWatchlistFilter,
    watchlistOrder,
    setWatchlistOrder,
  } = useAppStore();

  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const sortedWatchlist = useMemo(() => {
    const sorted = [...watchlist];

    switch (watchlistFilter) {
      case 'alphabetical':
        sorted.sort((a, b) => {
          const comparison = a.title.localeCompare(b.title);
          return watchlistOrder === 'asc' ? comparison : -comparison;
        });
        break;
      case 'rating':
        sorted.sort((a, b) => {
          const comparison = a.vote_average - b.vote_average;
          return watchlistOrder === 'asc' ? comparison : -comparison;
        });
        break;
      case 'release_date':
        sorted.sort((a, b) => {
          const dateA = new Date(a.release_date).getTime();
          const dateB = new Date(b.release_date).getTime();
          const comparison = dateA - dateB;
          return watchlistOrder === 'asc' ? comparison : -comparison;
        });
        break;
    }

    return sorted;
  }, [watchlist, watchlistFilter, watchlistOrder]);

  const handleMoviePress = useCallback(
    (movieId: number) => {
      navigation.navigate('Details', { movieId });
    },
    [navigation],
  );

  const handleRemove = useCallback(
    (movieId: number) => {
      removeFromWatchlist(movieId);
    },
    [removeFromWatchlist],
  );

  const handleFilterSelect = useCallback(
    (value: string) => {
      setWatchlistFilter(value as SortOption);
      setIsFilterOpen(false);
    },
    [setWatchlistFilter],
  );

  const toggleOrder = useCallback(() => {
    setWatchlistOrder(watchlistOrder === 'asc' ? 'desc' : 'asc');
  }, [watchlistOrder, setWatchlistOrder]);

  const getSelectedFilterLabel = useCallback(() => {
    const option = FILTER_OPTIONS.find(opt => opt.value === watchlistFilter);
    return option ? t(option.labelKey) : t('filter.rating');
  }, [watchlistFilter, t]);

  const openFilterModal = useCallback(() => {
    setIsFilterOpen(true);
  }, []);

  const closeFilterModal = useCallback(() => {
    setIsFilterOpen(false);
  }, []);

  const handleGoBack = useCallback(() => {
    navigation.goBack();
  }, [navigation]);

  return {
    // State
    sortedWatchlist,
    watchlistFilter,
    watchlistOrder,
    isFilterOpen,

    // Constants
    FILTER_OPTIONS,

    // Helpers
    getSelectedFilterLabel,

    // Actions
    handleMoviePress,
    handleRemove,
    handleFilterSelect,
    toggleOrder,
    openFilterModal,
    closeFilterModal,
    handleGoBack,
  };
};
