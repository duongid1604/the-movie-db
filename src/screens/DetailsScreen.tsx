import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  FlatList,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTranslation } from 'react-i18next';

import { CastMember, Movie } from '../types';
import { useDetailsScreen } from '../hooks';
import { COLORS, IMAGE_SIZES } from '../constants/config';
import { LoadingSpinner, ErrorMessage, UserScoreCircle } from '../components';

const { width } = Dimensions.get('window');

export const DetailsScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const { t } = useTranslation();

  const {
    movieDetails,
    credits,
    recommendations,
    isLoading,
    error,
    inWatchlist,
    getImageUrl,
    formatDate,
    formatRuntime,
    getCertification,
    getDirectorsAndWriters,
    fetchMovieData,
    handleWatchlistToggle,
    handleRecommendationPress,
    handleGoBack,
  } = useDetailsScreen();

  const renderHeader = () => {
    if (!movieDetails) return null;

    const certification = getCertification();
    const posterUrl = getImageUrl(
      movieDetails.poster_path,
      IMAGE_SIZES.POSTER.MEDIUM,
    );

    return (
      <View style={[styles.header, { paddingTop: insets.top }]}>
        <TouchableOpacity style={styles.backButton} onPress={handleGoBack}>
          <Text style={styles.backButtonText}>‹</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          {movieDetails.title}{' '}
          <Text style={styles.headerYear}>
            ({new Date(movieDetails.release_date).getFullYear()})
          </Text>
        </Text>

        <View style={styles.movieInfo}>
          {posterUrl ? (
            <Image source={{ uri: posterUrl }} style={styles.poster} />
          ) : (
            <View style={styles.posterPlaceholder}>
              <Text style={styles.posterPlaceholderText}>
                {t('common.noImage')}
              </Text>
            </View>
          )}

          <View style={styles.detailsContainer}>
            {certification && (
              <View style={styles.certificationBadge}>
                <Text style={styles.certificationText}>{certification}</Text>
              </View>
            )}

            <Text style={styles.releaseInfo}>
              {formatDate(movieDetails.release_date)} (US) •{' '}
              {formatRuntime(movieDetails.runtime)}
            </Text>

            <Text style={styles.genres}>
              {movieDetails.genres.map(g => g.name).join(', ')}
            </Text>

            <Text style={styles.statusLabel}>
              {t('details.status')}{' '}
              <Text style={styles.statusValue}>{movieDetails.status}</Text>
            </Text>

            <Text style={styles.statusLabel}>
              {t('details.originalLanguage')}{' '}
              <Text style={styles.statusValue}>
                {movieDetails.original_language.toUpperCase()}
              </Text>
            </Text>
          </View>
        </View>
      </View>
    );
  };

  const renderScoreAndCredits = () => {
    if (!movieDetails || !credits) return null;

    const crewMembers = getDirectorsAndWriters();

    return (
      <View style={styles.scoreSection}>
        <View style={styles.scoreContainer}>
          <UserScoreCircle score={movieDetails.vote_average} size={60} />
          <Text style={styles.scoreLabel}>{t('details.userScore')}</Text>
        </View>

        <View style={styles.creditsContainer}>
          {crewMembers.slice(0, 2).map((member, index) => (
            <View key={`${member.id}-${index}`} style={styles.creditItem}>
              <Text style={styles.creditName}>{member.name}</Text>
              <Text style={styles.creditJob}>{member.job}</Text>
            </View>
          ))}
        </View>
      </View>
    );
  };

  const renderOverview = () => {
    if (!movieDetails) return null;

    return (
      <View style={styles.overviewSection}>
        {movieDetails.tagline && (
          <Text style={styles.tagline}>{movieDetails.tagline}</Text>
        )}
        <Text style={styles.overviewTitle}>{t('details.overview')}</Text>
        <Text style={styles.overviewText}>{movieDetails.overview}</Text>

        <TouchableOpacity
          style={[
            styles.watchlistButton,
            inWatchlist && styles.watchlistButtonActive,
          ]}
          onPress={handleWatchlistToggle}>
          <Text style={styles.watchlistIcon}>🔖</Text>
          <Text style={styles.watchlistButtonText}>
            {inWatchlist
              ? t('details.removeFromWatchlist')
              : t('details.addToWatchlist')}
          </Text>
        </TouchableOpacity>
      </View>
    );
  };

  const renderCastMember = ({ item }: { item: CastMember }) => {
    const profileUrl = getImageUrl(
      item.profile_path,
      IMAGE_SIZES.PROFILE.MEDIUM,
    );

    return (
      <View style={styles.castCard}>
        {profileUrl ? (
          <Image source={{ uri: profileUrl }} style={styles.castImage} />
        ) : (
          <View style={styles.castImagePlaceholder}>
            <Text style={styles.castImagePlaceholderText}>
              {t('common.noPhoto')}
            </Text>
          </View>
        )}
        <View style={styles.castInfo}>
          <Text style={styles.castName} numberOfLines={2}>
            {item.name}
          </Text>
          <Text style={styles.castCharacter} numberOfLines={2}>
            {item.character}
          </Text>
        </View>
      </View>
    );
  };

  const renderCastSection = () => {
    if (!credits || credits.cast.length === 0) return null;

    return (
      <View style={styles.castSection}>
        <Text style={styles.sectionTitle}>{t('details.topBilledCast')}</Text>
        <FlatList
          data={credits.cast.slice(0, 10)}
          renderItem={renderCastMember}
          keyExtractor={item => item.id.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.castList}
        />
      </View>
    );
  };

  const renderRecommendation = ({ item }: { item: Movie }) => {
    const posterUrl = getImageUrl(item.poster_path, IMAGE_SIZES.POSTER.SMALL);

    return (
      <TouchableOpacity
        style={styles.recommendationCard}
        onPress={() => handleRecommendationPress(item.id)}>
        {posterUrl ? (
          <Image
            source={{ uri: posterUrl }}
            style={styles.recommendationImage}
          />
        ) : (
          <View style={styles.recommendationImagePlaceholder}>
            <Text style={styles.recommendationPlaceholderText}>
              {t('common.noImage')}
            </Text>
          </View>
        )}
        <Text style={styles.recommendationTitle} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={styles.recommendationRating}>
          {Math.round(item.vote_average * 10)}%
        </Text>
      </TouchableOpacity>
    );
  };

  const renderRecommendationsSection = () => {
    if (recommendations.length === 0) return null;

    return (
      <View style={styles.recommendationsSection}>
        <Text style={styles.sectionTitle}>{t('details.recommendations')}</Text>
        <FlatList
          data={recommendations}
          renderItem={renderRecommendation}
          keyExtractor={item => item.id.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.recommendationsList}
        />
      </View>
    );
  };

  if (isLoading) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <LoadingSpinner message={t('details.loadingDetails')} />
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <TouchableOpacity
          style={[styles.backButton, styles.backButtonError]}
          onPress={handleGoBack}>
          <Text style={styles.backButtonText}>‹</Text>
        </TouchableOpacity>
        <ErrorMessage message={error} onRetry={fetchMovieData} />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: insets.bottom + 20 }}>
      {renderHeader()}
      {renderScoreAndCredits()}
      {renderOverview()}
      {renderCastSection()}
      {renderRecommendationsSection()}
    </ScrollView>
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
  backButtonError: {
    position: 'absolute',
    top: 50,
    left: 16,
    zIndex: 1,
  },
  backButtonText: {
    color: COLORS.SECONDARY,
    fontSize: 40,
    fontWeight: '300',
    lineHeight: 40,
  },
  headerTitle: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  headerYear: {
    fontWeight: 'normal',
    color: COLORS.TEXT_LIGHT,
  },
  movieInfo: {
    flexDirection: 'row',
  },
  poster: {
    width: width * 0.25,
    aspectRatio: 2 / 3,
    borderRadius: 8,
  },
  posterPlaceholder: {
    width: width * 0.25,
    aspectRatio: 2 / 3,
    borderRadius: 8,
    backgroundColor: COLORS.BORDER,
    justifyContent: 'center',
    alignItems: 'center',
  },
  posterPlaceholderText: {
    color: COLORS.TEXT_SECONDARY,
    fontSize: 12,
  },
  detailsContainer: {
    flex: 1,
    marginLeft: 16,
    justifyContent: 'center',
  },
  certificationBadge: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.TEXT_SECONDARY,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginBottom: 8,
  },
  certificationText: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 12,
    fontWeight: '600',
  },
  releaseInfo: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 13,
    marginBottom: 6,
  },
  genres: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 13,
    marginBottom: 8,
  },
  statusLabel: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 13,
    marginBottom: 4,
  },
  statusValue: {
    fontWeight: '600',
  },
  scoreSection: {
    flexDirection: 'row',
    backgroundColor: COLORS.PRIMARY,
    paddingHorizontal: 16,
    paddingVertical: 16,
    alignItems: 'center',
  },
  scoreContainer: {
    alignItems: 'center',
    marginRight: 24,
  },
  scoreLabel: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 12,
    marginTop: 8,
    fontWeight: '600',
  },
  creditsContainer: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  creditItem: {
    marginRight: 16,
  },
  creditName: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 14,
    fontWeight: 'bold',
  },
  creditJob: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 12,
    opacity: 0.8,
  },
  overviewSection: {
    backgroundColor: COLORS.PRIMARY,
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  tagline: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 16,
    fontStyle: 'italic',
    marginBottom: 16,
    opacity: 0.9,
  },
  overviewTitle: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  overviewText: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 20,
  },
  watchlistButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.TEXT_PRIMARY,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  watchlistButtonActive: {
    backgroundColor: COLORS.SECONDARY,
  },
  watchlistIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  watchlistButtonText: {
    color: COLORS.TEXT_LIGHT,
    fontSize: 14,
    fontWeight: '600',
  },
  castSection: {
    paddingVertical: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.TEXT_PRIMARY,
    marginBottom: 16,
    paddingHorizontal: 16,
  },
  castList: {
    paddingHorizontal: 16,
  },
  castCard: {
    width: 130,
    marginRight: 12,
    backgroundColor: COLORS.BACKGROUND,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
  },
  castImage: {
    width: '100%',
    height: 160,
  },
  castImagePlaceholder: {
    width: '100%',
    height: 160,
    backgroundColor: COLORS.BORDER,
    justifyContent: 'center',
    alignItems: 'center',
  },
  castImagePlaceholderText: {
    color: COLORS.TEXT_SECONDARY,
    fontSize: 12,
  },
  castInfo: {
    padding: 10,
  },
  castName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.TEXT_PRIMARY,
    marginBottom: 4,
  },
  castCharacter: {
    fontSize: 12,
    color: COLORS.TEXT_SECONDARY,
  },
  recommendationsSection: {
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: COLORS.BORDER,
  },
  recommendationsList: {
    paddingHorizontal: 16,
  },
  recommendationCard: {
    width: 150,
    marginRight: 12,
  },
  recommendationImage: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginBottom: 8,
  },
  recommendationImagePlaceholder: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    backgroundColor: COLORS.BORDER,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  recommendationPlaceholderText: {
    color: COLORS.TEXT_SECONDARY,
    fontSize: 12,
  },
  recommendationTitle: {
    fontSize: 14,
    color: COLORS.TEXT_PRIMARY,
    marginBottom: 4,
  },
  recommendationRating: {
    fontSize: 12,
    color: COLORS.TEXT_SECONDARY,
  },
});
