import { Gauge } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown } from 'react-native-reanimated';
import Svg, { Circle, Path } from 'react-native-svg';

import { formatKm } from '../domain/garage';
import type { Car } from '../domain/types';
import { colors, fonts, radii } from '../theme/tokens';
import { HealthRing } from './HealthRing';

interface HeroCarCardProps {
  car: Car;
  score: number;
}

export function HeroCarCard({ car, score }: HeroCarCardProps) {
  return (
    <Animated.View
      entering={FadeInDown.delay(110).springify().damping(17).stiffness(120).mass(0.9)}
      style={styles.card}
      accessibilityLabel={`${car.model}, ${car.year}, przebieg ${formatKm(car.mileageKm)}, forma ${score} na 100`}
    >
      <LinearGradient
        colors={['#1B2620', '#121815', '#0E1310']}
        locations={[0, 0.58, 1]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      <View pointerEvents="none" style={StyleSheet.absoluteFill}>
        <Svg width="100%" height="100%" viewBox="0 0 350 196" preserveAspectRatio="xMaxYMid slice">
          <Circle cx="300" cy="44" r="132" stroke={colors.darkCardLine} strokeWidth="1.1" fill="none" />
          <Circle cx="300" cy="44" r="98" stroke={colors.darkCardLine} strokeWidth="1.1" fill="none" />
          <Circle cx="300" cy="44" r="64" stroke={colors.darkCardLine} strokeWidth="1.1" fill="none" />
          <Path
            d="M-20 170 C 62 122, 126 212, 218 150 S 330 104, 384 144"
            stroke="rgba(216, 242, 90, 0.24)"
            strokeWidth="1.5"
            strokeDasharray="3 8"
            fill="none"
          />
          <Circle cx="218" cy="150" r="4" fill={colors.lime} opacity={0.8} />
        </Svg>
      </View>

      <View style={styles.topRow}>
        <Text style={styles.eyebrow}>TWÓJ SAMOCHÓD</Text>
        <View style={styles.yearPill}>
          <Text style={styles.yearText}>{car.year}</Text>
        </View>
      </View>

      <View style={styles.bodyRow}>
        <View style={styles.carInfo}>
          <Text style={styles.model} numberOfLines={1}>
            {car.model}
          </Text>
          <Text style={styles.meta} numberOfLines={1}>
            {car.make} · {car.variant}
          </Text>

          <View style={styles.detailsRow}>
            <View style={styles.plate}>
              <View style={styles.plateStrip} />
              <Text style={styles.plateText}>{car.plate}</Text>
            </View>
            <View style={styles.kmRow}>
              <Gauge size={13} color={colors.creamMuted} strokeWidth={1.9} />
              <Text style={styles.kmText}>{formatKm(car.mileageKm)}</Text>
            </View>
          </View>
        </View>

        <HealthRing score={score} size={88} strokeWidth={7} />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: 22,
    borderRadius: radii.xl,
    paddingHorizontal: 18,
    paddingTop: 17,
    paddingBottom: 18,
    overflow: 'hidden',
    backgroundColor: colors.darkCard,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  eyebrow: {
    fontFamily: fonts.bodyBold,
    fontSize: 10,
    lineHeight: 13,
    letterSpacing: 1.5,
    color: colors.creamMuted,
  },
  yearPill: {
    borderRadius: radii.pill,
    paddingHorizontal: 9,
    paddingVertical: 4,
    backgroundColor: 'rgba(246, 241, 231, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(246, 241, 231, 0.08)',
  },
  yearText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 10.5,
    lineHeight: 13,
    color: colors.cream,
    letterSpacing: 0.3,
  },
  bodyRow: {
    marginTop: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  carInfo: {
    flex: 1,
    paddingRight: 8,
  },
  model: {
    fontFamily: fonts.display,
    fontSize: 28,
    lineHeight: 34,
    letterSpacing: -0.7,
    color: colors.cream,
  },
  meta: {
    marginTop: 3,
    fontFamily: fonts.body,
    fontSize: 12,
    lineHeight: 17,
    color: colors.creamMuted,
  },
  detailsRow: {
    marginTop: 17,
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 10,
  },
  plate: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 7,
    borderWidth: 1,
    borderColor: 'rgba(246, 241, 231, 0.26)',
    backgroundColor: 'rgba(246, 241, 231, 0.06)',
    paddingRight: 8,
    height: 25,
    overflow: 'hidden',
  },
  plateStrip: {
    width: 5,
    height: '100%',
    backgroundColor: colors.orange,
    marginRight: 7,
  },
  plateText: {
    fontFamily: fonts.bodyBold,
    fontSize: 10.5,
    lineHeight: 13,
    letterSpacing: 1.1,
    color: colors.cream,
  },
  kmRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  kmText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 11.5,
    lineHeight: 15,
    color: colors.cream,
  },
});
