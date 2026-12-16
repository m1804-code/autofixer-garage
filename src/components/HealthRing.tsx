import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedProps,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle, G } from 'react-native-svg';

import { getScoreTone } from '../domain/garage';
import { colors, fonts } from '../theme/tokens';
import { AnimatedNumber } from './AnimatedNumber';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

type HealthRingProps = {
  score: number;
  size?: number;
  strokeWidth?: number;
};

export function HealthRing({ score, size = 88, strokeWidth = 7 }: HealthRingProps) {
  const progress = useSharedValue(0);
  const radius = (size - strokeWidth) / 2;
  const center = size / 2;
  const circumference = 2 * Math.PI * radius;

  const tone = getScoreTone(score);
  const ringColor = tone.tone === 'low' ? colors.orange : colors.lime;
  const caption = tone.tone === 'great' ? 'ŚWIETNA' : tone.tone === 'good' ? 'DOBRA' : 'UWAGA';

  useEffect(() => {
    progress.value = withTiming(score / 100, {
      duration: 1000,
      easing: Easing.out(Easing.cubic),
    });
  }, [progress, score]);

  const animatedProps = useAnimatedProps(() => ({
    strokeDashoffset: circumference * (1 - progress.value),
  }));

  return (
    <View
      style={styles.wrap}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={`Forma samochodu: ${score} na 100`}
      accessibilityValue={{ min: 0, max: 100, now: score }}
    >
      <View style={{ width: size, height: size }}>
        <Svg width={size} height={size} style={StyleSheet.absoluteFill}>
          <G transform={`rotate(-90 ${center} ${center})`}>
            <Circle
              cx={center}
              cy={center}
              r={radius}
              stroke={colors.darkCardLine}
              strokeWidth={strokeWidth}
              fill="none"
            />
            <AnimatedCircle
              cx={center}
              cy={center}
              r={radius}
              stroke={ringColor}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              fill="none"
              strokeDasharray={`${circumference} ${circumference}`}
              animatedProps={animatedProps}
            />
          </G>
        </Svg>
        <View style={styles.valueWrap}>
          <AnimatedNumber value={score} style={styles.value} />
          <Text style={styles.denominator}>/ 100</Text>
        </View>
      </View>
      <Text style={[styles.caption, { color: ringColor }]}>{caption}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
  },
  valueWrap: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  value: {
    fontFamily: fonts.displayBold,
    fontSize: 26,
    lineHeight: 29,
    color: colors.cream,
    letterSpacing: -0.9,
  },
  denominator: {
    marginTop: 1,
    fontFamily: fonts.bodyMedium,
    fontSize: 9,
    lineHeight: 11,
    color: colors.creamMuted,
    letterSpacing: 0.3,
  },
  caption: {
    marginTop: 6,
    fontFamily: fonts.bodyBold,
    fontSize: 9,
    lineHeight: 12,
    letterSpacing: 1.5,
  },
});
