import React from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  Text,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';

import { Movie } from '../types';
import { useHomeScreen } from '../hooks';
import { COLORS, CATEGORY_KEYS, SORT_KEYS, SORT_OPTIONS } from '../constants/config';
import {
  MovieCard,
  Dropdown,
  LoadingSpinner,
  ErrorMessage,
  EmptyState,
  Header,
} from '../components';

export const HomeScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();

  const {
    movies,
    searchQuery,
    isLoading,
    error,
    page,
    totalPages,
    isLoadingMore,
    selectedCategory,
    selectedSortOption,
    setSearchQuery,
    handleSearch,
    handleLoadMore,
    handleCategoryChange,
    handleSortChange,
    handleMoviePress,
    handleRetry,
  } = useHomeScreen();

  const CATEGORY_OPTIONS = [
    { label: t(CATEGORY_KEYS.now_playing), value: 'now_playing' },
    { label: t(CATEGORY_KEYS.upcoming), value: 'upcoming' },
    { label: t(CATEGORY_KEYS.popular), value: 'popular' },
  ];

  const SORT_OPTIONS_LIST = [
    { label: t(SORT_KEYS.alphabetical), value: SORT_OPTIONS.ALPHABETICAL },
    { label: t(SORT_KEYS.rating), value: SORT_OPTIONS.RATING },
    { label: t(SORT_KEYS.release_date), value: SORT_OPTIONS.RELEASE_DATE },
  ];

  const renderControls = () => (
    <View style={styles.controls}>
      <Dropdown
        options={CATEGORY_OPTIONS}
        selectedValue={selectedCategory}
        onSelect={handleCategoryChange}
        placeholder={t('home.selectCategory')}
      />

      <Dropdown
        options={SORT_OPTIONS_LIST}
        selectedValue={selectedSortOption}
        onSelect={handleSortChange}
        placeholder={t('home.sortBy')}
      />

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder={t('home.searchPlaceholder')}
          placeholderTextColor={COLORS.TEXT_SECONDARY}
          value={searchQuery}
          onChangeText={setSearchQuery}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
        />
      </View>

      <TouchableOpacity
        style={[
          styles.searchButton,
          searchQuery.trim() && styles.searchButtonActive,
        ]}
        onPress={handleSearch}>
        <Text
          style={[
            styles.searchButtonText,
            searchQuery.trim() && styles.searchButtonTextActive,
          ]}>
          {t('common.search')}
        </Text>
      </TouchableOpacity>
    </View>
  );

  const renderMovie = ({ item }: { item: Movie }) => (
    <MovieCard movie={item} onPress={() => handleMoviePress(item.id)} />
  );

  const renderFooter = () => {
    if (isLoadingMore) {
      return (
        <View style={styles.loadingMore}>
          <LoadingSpinner message={t('home.loadingMore')} />
        </View>
      );
    }

    if (page < totalPages) {
      return (
        <TouchableOpacity
          style={styles.loadMoreButton}
          onPress={handleLoadMore}>
          <Text style={styles.loadMoreText}>{t('home.loadMore')}</Text>
        </TouchableOpacity>
      );
    }

    return null;
  };

  const renderContent = () => {
    if (isLoading) {
      return <LoadingSpinner message={t('home.loadingMovies')} />;
    }

    if (error) {
      return <ErrorMessage message={error} onRetry={handleRetry} />;
    }

    if (movies.length === 0) {
      return (
        <EmptyState
          title={t('home.noMoviesFound')}
          message={
            searchQuery
              ? t('home.adjustSearchTerms')
              : t('home.noMoviesInCategory')
          }
        />
      );
    }

    return (
      <FlatList
        data={movies}
        renderItem={renderMovie}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.listContent}
        ListFooterComponent={renderFooter}
        showsVerticalScrollIndicator={false}
      />
    );
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Header />
      {renderControls()}
      <View style={styles.listContainer}>{renderContent()}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BACKGROUND,
  },
  controls: {
    paddingHorizontal: 0,
  },
  searchContainer: {
    marginHorizontal: 16,
    marginVertical: 8,
  },
  searchInput: {
    backgroundColor: COLORS.CARD_BACKGROUND,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: COLORS.TEXT_PRIMARY,
  },
  searchButton: {
    backgroundColor: COLORS.CARD_BACKGROUND,
    marginHorizontal: 16,
    marginVertical: 8,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  searchButtonText: {
    fontSize: 16,
    color: COLORS.TEXT_SECONDARY,
    fontWeight: '500',
  },
  searchButtonActive: {
    backgroundColor: COLORS.SECONDARY,
  },
  searchButtonTextActive: {
    color: COLORS.TEXT_LIGHT,
    fontWeight: 'bold',
  },
  listContainer: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 20,
  },
  loadingMore: {
    paddingVertical: 20,
  },
  loadMoreButton: {
    backgroundColor: COLORS.SECONDARY,
    marginHorizontal: 16,
    marginVertical: 16,
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  loadMoreText: {
    fontSize: 16,
    color: COLORS.TEXT_LIGHT,
    fontWeight: 'bold',
  },
});
