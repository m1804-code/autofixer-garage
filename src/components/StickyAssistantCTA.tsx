import { ArrowUpRight, Sparkles } from 'lucide-react-native';
import React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { colors, fonts, radii, shadows } from '../theme/tokens';
import { PressableScale } from './PressableScale';

interface StickyAssistantCTAProps {
  onPress: () => void;
}

export function StickyAssistantCTA({ onPress }: StickyAssistantCTAProps) {
  const insets = useSafeAreaInsets();
  const bottom = Platform.OS === 'web' ? 29 : Math.max(insets.bottom, 14);

  return (
    <Animated.View
      entering={FadeInDown.delay(420).springify().damping(18).stiffness(140)}
      pointerEvents="box-none"
      style={[styles.wrap, { paddingBottom: bottom }]}
    >
      <LinearGradient
        pointerEvents="none"
        colors={['rgba(244, 240, 231, 0)', 'rgba(244, 240, 231, 0.92)', colors.canvas]}
        locations={[0, 0.45, 1]}
        style={StyleSheet.absoluteFill}
      />
      <PressableScale
        onPress={onPress}
        pressedScale={0.975}
        style={styles.button}
        accessibilityRole="button"
        accessibilityLabel="Zapytaj asystenta o swoje auto"
        accessibilityHint="Otwiera panel z losową wskazówką, zdjęciem i prognozą wydatków"
        testID="assistant-cta"
      >
        <View style={styles.iconWrap}>
          <Sparkles size={18} color={colors.ink} strokeWidth={2.3} />
        </View>
        <Text style={styles.label}>Zapytaj asystenta</Text>
        <View style={styles.arrowWrap}>
          <ArrowUpRight size={17} color={colors.cream} strokeWidth={2.2} />
        </View>
      </PressableScale>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingTop: 28,
    paddingHorizontal: 20,
  },
  button: {
    height: 58,
    borderRadius: 21,
    paddingHorizontal: 9,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.ink,
    ...shadows.floating,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 15,
    backgroundColor: colors.lime,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    flex: 1,
    marginLeft: 12,
    fontFamily: fonts.display,
    fontSize: 15,
    lineHeight: 19,
    letterSpacing: -0.2,
    color: colors.cream,
  },
  arrowWrap: {
    width: 36,
    height: 36,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(246, 241, 231, 0.08)',
    marginRight: 3,
  },
});
