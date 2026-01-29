import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../constants/config';

interface UserScoreCircleProps {
  score: number;
  size?: number;
}

export const UserScoreCircle: React.FC<UserScoreCircleProps> = ({
  score,
  size = 60,
}) => {
  const percentage = Math.round(score * 10);
  const strokeWidth = size * 0.1;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progressOffset = circumference - (percentage / 100) * circumference;

  const getColor = () => {
    if (percentage >= 70) return COLORS.TERTIARY;
    if (percentage >= 40) return COLORS.WARNING;
    return COLORS.ERROR;
  };

  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <View style={[styles.background, { width: size, height: size }]}>
        <View
          style={[
            styles.progressRing,
            {
              width: size,
              height: size,
              borderRadius: size / 2,
              borderWidth: strokeWidth,
              borderColor: COLORS.PRIMARY + '40',
            },
          ]}
        />
        <View
          style={[
            styles.progressFill,
            {
              width: size - strokeWidth * 2,
              height: size - strokeWidth * 2,
              borderRadius: (size - strokeWidth * 2) / 2,
            },
          ]}>
          <Text style={[styles.scoreText, { fontSize: size * 0.3 }]}>
            {percentage}
          </Text>
        </View>
        <View
          style={[
            styles.progressArc,
            {
              width: size,
              height: size,
              borderRadius: size / 2,
              borderWidth: strokeWidth,
              borderColor: getColor(),
              borderTopColor: 'transparent',
              borderRightColor:
                percentage > 25 ? getColor() : 'transparent',
              borderBottomColor:
                percentage > 50 ? getColor() : 'transparent',
              borderLeftColor:
                percentage > 75 ? getColor() : 'transparent',
              transform: [{ rotate: '-135deg' }],
            },
          ]}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  background: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.PRIMARY,
    borderRadius: 100,
  },
  progressRing: {
    position: 'absolute',
  },
  progressFill: {
    backgroundColor: COLORS.PRIMARY,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scoreText: {
    color: COLORS.TEXT_LIGHT,
    fontWeight: 'bold',
  },
  progressArc: {
    position: 'absolute',
  },
});
