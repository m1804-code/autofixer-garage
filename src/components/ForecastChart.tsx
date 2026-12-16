import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';

import { formatNumber, formatPln } from '../domain/garage';
import type { Forecast } from '../domain/types';
import { colors, fonts } from '../theme/tokens';

interface ForecastChartProps {
  forecast: Forecast;
  playToken: number;
  compact: boolean;
}

interface ForecastBarProps {
  amount: number;
  label: string;
  maxAmount: number;
  highlighted: boolean;
  index: number;
  barMaxHeight: number;
  compact: boolean;
}

function ForecastBar({
  amount,
  label,
  maxAmount,
  highlighted,
  index,
  barMaxHeight,
  compact,
}: ForecastBarProps) {
  const height = useSharedValue(0);
  const target = Math.max(10, (amount / maxAmount) * barMaxHeight);

  useEffect(() => {
    height.value = 0;
    height.value = withDelay(
      index * 55,
      withTiming(target, { duration: 540, easing: Easing.out(Easing.cubic) }),
    );
  }, [height, index, target]);

  const barStyle = useAnimatedStyle(() => ({
    height: height.value,
  }));

  return (
    <View style={styles.barColumn}>
      <Text
        style={[styles.barValue, highlighted ? styles.barValueHighlight : styles.barValueMuted]}
        numberOfLines={1}
      >
        {formatNumber(amount)}
      </Text>
      <View style={[styles.barWell, { height: barMaxHeight }]}>
        <Animated.View
          style={[
            styles.bar,
            {
              width: compact ? 18 : 22,
              backgroundColor: highlighted ? colors.orange : 'rgba(248, 243, 232, 0.2)',
            },
            barStyle,
          ]}
        />
      </View>
      <Text
        style={[styles.monthLabel, highlighted && styles.monthLabelHighlight]}
        numberOfLines={1}
      >
        {label}
      </Text>
    </View>
  );
}

export function ForecastChart({ forecast, playToken, compact }: ForecastChartProps) {
  const maxAmount = Math.max(...forecast.months.map((month) => month.amount), 1);
  const barMaxHeight = compact ? 44 : 54;

  const summary = forecast.months
    .map((month) => `${month.label} ${formatNumber(month.amount)} zł`)
    .join(', ');

  return (
    <View
      style={[styles.card, compact && styles.cardCompact]}
      accessible
      accessibilityLabel={`Prognoza wydatków na sześć miesięcy: łącznie ${formatNumber(
        forecast.total,
      )} zł. ${summary}. ${forecast.note}.`}
    >
      <View style={styles.headerRow}>
        <View style={styles.headerCopy}>
          <Text style={styles.kicker}>PROGNOZA WYDATKÓW</Text>
          <Text style={styles.note} numberOfLines={1}>
            {forecast.note}
          </Text>
        </View>
        <View style={styles.totalWrap}>
          <Text style={styles.total}>{formatPln(forecast.total)}</Text>
          <Text style={styles.totalCaption}>na 6 miesięcy</Text>
        </View>
      </View>

      <View style={styles.chartRow} key={playToken}>
        {forecast.months.map((month, index) => (
          <ForecastBar
            key={`${month.label}-${index}`}
            amount={month.amount}
            label={month.label}
            maxAmount={maxAmount}
            highlighted={index === forecast.highlightIndex}
            index={index}
            barMaxHeight={barMaxHeight}
            compact={compact}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    marginTop: 12,
    backgroundColor: colors.dark,
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 13,
  },
  cardCompact: {
    marginTop: 10,
    paddingTop: 12,
    paddingBottom: 11,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
  },
  headerCopy: {
    flex: 1,
    minWidth: 0,
  },
  kicker: {
    fontFamily: fonts.bodyBold,
    fontSize: 9.5,
    lineHeight: 13,
    letterSpacing: 1.4,
    color: colors.creamMuted,
  },
  note: {
    marginTop: 3,
    fontFamily: fonts.bodyMedium,
    fontSize: 11.5,
    lineHeight: 15,
    color: 'rgba(248, 243, 232, 0.72)',
  },
  totalWrap: {
    alignItems: 'flex-end',
  },
  total: {
    fontFamily: fonts.display,
    fontSize: 20,
    lineHeight: 24,
    letterSpacing: -0.5,
    color: colors.cream,
  },
  totalCaption: {
    marginTop: 1,
    fontFamily: fonts.bodyMedium,
    fontSize: 10,
    lineHeight: 13,
    color: colors.creamMuted,
  },
  chartRow: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 4,
  },
  barColumn: {
    flex: 1,
    alignItems: 'center',
  },
  barValue: {
    height: 15,
    fontFamily: fonts.bodySemiBold,
    fontSize: 10.5,
    lineHeight: 14,
    letterSpacing: 0.1,
  },
  barValueHighlight: {
    color: colors.orange,
  },
  barValueMuted: {
    color: 'rgba(246, 241, 231, 0.52)',
    fontFamily: fonts.bodyMedium,
    fontSize: 9.5,
  },
  barWell: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  bar: {
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    borderBottomLeftRadius: 3,
    borderBottomRightRadius: 3,
  },
  monthLabel: {
    marginTop: 7,
    fontFamily: fonts.bodyMedium,
    fontSize: 10.5,
    lineHeight: 14,
    color: 'rgba(248, 243, 232, 0.48)',
  },
  monthLabelHighlight: {
    color: colors.cream,
    fontFamily: fonts.bodySemiBold,
  },
});
