# Movie Database App

A React Native mobile application for browsing movies using The Movie Database (TMDB) API. Users can explore movies by category, search for specific titles, view detailed information, and manage a personal watchlist.

## Features

- **Browse Movies**: View movies by category (Now Playing, Upcoming, Popular)
- **Sort Options**: Sort movies alphabetically, by rating, or release date
- **Search**: Search for movies by title
- **Movie Details**: View comprehensive movie information including:
  - Poster and basic info
  - User score rating
  - Cast members
  - Director and writer credits
  - Movie recommendations
- **Watchlist**: Add/remove movies to a personal watchlist with persistent storage
- **Internationalization**: i18n support using react-i18next

## Tech Stack

- **React Native** (CLI, not Expo)
- **TypeScript**
- **React Navigation** (Native Stack + Bottom Tabs)
- **Zustand** - State management with AsyncStorage persistence
- **Axios** - HTTP client for API calls
- **react-i18next** - Internationalization
- **react-native-localize** - Device locale detection

## Project Structure

```
src/
├── assets/
│   └── images/           # App images and logo
├── components/           # Reusable UI components
│   ├── Dropdown.tsx
│   ├── EmptyState.tsx
│   ├── ErrorMessage.tsx
│   ├── Header.tsx
│   ├── LoadingSpinner.tsx
│   ├── MovieCard.tsx
│   └── UserScoreCircle.tsx
├── constants/
│   └── config.ts         # API config, colors, categories
├── hooks/                # Custom React hooks
│   ├── useDetailsScreen.ts
│   ├── useHomeScreen.ts
│   └── useWatchlistScreen.ts
├── i18n/                 # Internationalization
│   ├── en.ts             # English translations
│   └── index.ts          # i18n configuration
├── navigation/
│   └── AppNavigator.tsx  # Navigation configuration
├── screens/
│   ├── DetailsScreen.tsx
│   ├── HomeScreen.tsx
│   └── WatchlistScreen.tsx
├── services/
│   └── api.ts            # TMDB API service
├── store/
│   └── useAppStore.ts    # Zustand store
└── types/
    └── index.ts          # TypeScript type definitions
```

## Getting Started

### Prerequisites

- Node.js >= 20
- React Native CLI
- Xcode (for iOS)
- Android Studio (for Android)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd DuongDylanNguyen
```

2. Install dependencies:
```bash
npm install
```

3. Install iOS pods:
```bash
cd ios && pod install && cd ..
```

### Running the App

**Start Metro bundler:**
```bash
npm start
```

**iOS:**
```bash
npm run ios
```

**Android:**
```bash
npm run android
```

## Screens

### Home Screen
- Category dropdown (Now Playing, Upcoming, Popular)
- Sort by dropdown (Alphabetical, Rating, Release Date)
- Search input with active state indicator
- Movie list with pagination (Load More)

### Details Screen
- Movie poster and basic information
- User score circle
- Cast carousel
- Recommendations carousel
- Add/Remove from Watchlist button

### Watchlist Screen
- User profile header
- Filter and sort options
- Saved movies list with remove functionality

## State Management

The app uses Zustand for state management with the following persisted states:
- Selected category preference
- Selected sort option
- Watchlist filter and order
- User's watchlist

## Internationalization

The app supports internationalization using react-i18next. Translation files are located in `src/i18n/`.

To add a new language:
1. Create a new translation file (e.g., `src/i18n/vi.ts`)
2. Add the language to the resources in `src/i18n/index.ts`

## Troubleshooting

If you encounter issues:
- Make sure you have completed the [React Native Environment Setup](https://reactnative.dev/docs/set-up-your-environment)
- For iOS, ensure CocoaPods are installed: `cd ios && pod install`
- Clear Metro cache: `npm start -- --reset-cache`

## License

This project is for educational purposes.
