import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';

import { Movie } from '../types';
import { useWatchlistScreen } from '../hooks';
import { COLORS } from '../constants/config';
import { MovieCard, EmptyState } from '../components';

export const WatchlistScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();

  const {
    sortedWatchlist,
    watchlistFilter,
    watchlistOrder,
    isFilterOpen,
    FILTER_OPTIONS,
    getSelectedFilterLabel,
    handleMoviePress,
    handleRemove,
    handleFilterSelect,
    toggleOrder,
    openFilterModal,
    closeFilterModal,
    handleGoBack,
  } = useWatchlistScreen();

  const renderHeader = () => (
    <View style={[styles.header, { paddingTop: insets.top }]}>
      <TouchableOpacity style={styles.backButton} onPress={handleGoBack}>
        <Text style={styles.backButtonText}>‹</Text>
      </TouchableOpacity>

      <View style={styles.userInfo}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{t('user.avatarLetter')}</Text>
        </View>
        <View style={styles.userDetails}>
          <Text style={styles.userName}>{t('user.name')}</Text>
          <Text style={styles.memberSince}>{t('user.memberSince')}</Text>
        </View>
      </View>
    </View>
  );

  const renderFilters = () => (
    <View style={styles.filterContainer}>
      <Text style={styles.watchlistTitle}>{t('watchlist.title')}</Text>

      <View style={styles.filterRow}>
        <Text style={styles.filterLabel}>{t('watchlist.filterBy')}</Text>

        <TouchableOpacity style={styles.filterButton} onPress={openFilterModal}>
          <Text style={styles.filterButtonText}>{getSelectedFilterLabel()}</Text>
          <Text style={styles.filterArrow}>▼</Text>
        </TouchableOpacity>

        <Text style={styles.orderLabel}>{t('watchlist.order')}</Text>

        <TouchableOpacity style={styles.orderButton} onPress={toggleOrder}>
          <Text style={styles.orderArrow}>
            {watchlistOrder === 'asc' ? '↑' : '↓'}
          </Text>
        </TouchableOpacity>
      </View>

      <Modal
        visible={isFilterOpen}
        transparent
        animationType="fade"
        onRequestClose={closeFilterModal}>
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={closeFilterModal}>
          <View style={styles.modalContent}>
            {FILTER_OPTIONS.map(option => (
              <TouchableOpacity
                key={option.value}
                style={[
                  styles.filterOption,
                  option.value === watchlistFilter && styles.filterOptionActive,
                ]}
                onPress={() => handleFilterSelect(option.value)}>
                <Text
                  style={[
                    styles.filterOptionText,
                    option.value === watchlistFilter &&
                      styles.filterOptionTextActive,
                  ]}>
                  {t(option.labelKey)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );

  const renderMovie = ({ item }: { item: Movie }) => (
    <MovieCard
      movie={item}
      onPress={() => handleMoviePress(item.id)}
      onRemove={() => handleRemove(item.id)}
      showRemoveButton
    />
  );

  const renderContent = () => {
    if (sortedWatchlist.length === 0) {
      return (
        <EmptyState
          title={t('watchlist.emptyTitle')}
          message={t('watchlist.emptyMessage')}
        />
      );
    }

    return (
      <FlatList
        data={sortedWatchlist}
        renderItem={renderMovie}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    );
  };

  return (
    <View style={styles.container}>
      {renderHeader()}
      {renderFilters()}
      <View style={styles.listContainer}>{renderContent()}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BACKGROUND,
  },
  header: {
    backgroundColor: COLORS.PRIMARY,
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  backButton: {
    marginBottom: 10,
  },
  backButtonText: {
    color: COLORS.SECONDARY,
    fontSize: 40,
    fontWeight: '300',
    lineHeight: 40,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: COLORS.AVATAR,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  avatarText: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 24,
    fontWeight: 'bold',
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  memberSince: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 14,
    opacity: 0.8,
  },
  filterContainer: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.BORDER,
  },
  watchlistTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.TEXT_PRIMARY,
    marginBottom: 12,
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  filterLabel: {
    fontSize: 14,
    color: COLORS.TEXT_SECONDARY,
    marginRight: 8,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  filterButtonText: {
    fontSize: 14,
    color: COLORS.SECONDARY,
    fontWeight: '600',
    marginRight: 4,
  },
  filterArrow: {
    fontSize: 10,
    color: COLORS.SECONDARY,
  },
  orderLabel: {
    fontSize: 14,
    color: COLORS.TEXT_SECONDARY,
    marginRight: 8,
  },
  orderButton: {
    padding: 4,
  },
  orderArrow: {
    fontSize: 18,
    color: COLORS.TEXT_PRIMARY,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: COLORS.OVERLAY,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: COLORS.BACKGROUND,
    borderRadius: 12,
    width: '70%',
    overflow: 'hidden',
  },
  filterOption: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.BORDER,
  },
  filterOptionActive: {
    backgroundColor: COLORS.TEXT_LIGHT,
  },
  filterOptionText: {
    fontSize: 16,
    color: COLORS.TEXT_PRIMARY,
  },
  filterOptionTextActive: {
    color: COLORS.SECONDARY,
    fontWeight: '600',
  },
  listContainer: {
    flex: 1,
  },
  listContent: {
    paddingVertical: 8,
    paddingBottom: 20,
  },
});
