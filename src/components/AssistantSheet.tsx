import { Shuffle, Sparkles, X } from 'lucide-react-native';
import React, { useCallback, useEffect, useMemo, useRef } from 'react';
import { Platform, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';
import Animated, {
  Easing,
  Extrapolation,
  FadeIn,
  FadeInDown,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { scheduleOnRN } from 'react-native-worklets';

import { insightImages } from '../data/images';
import type { Forecast, Insight } from '../domain/types';
import { haptics } from '../lib/haptics';
import { colors, fonts, radii, shadows } from '../theme/tokens';
import { ForecastChart } from './ForecastChart';
import { PressableScale } from './PressableScale';

interface AssistantSheetProps {
  open: boolean;
  insight: Insight | null;
  forecast: Forecast;
  playToken: number;
  onClose: () => void;
  onGestureDismiss: () => void;
  onShuffle: () => void;
}

export function AssistantSheet({
  open,
  insight,
  forecast,
  playToken,
  onClose,
  onGestureDismiss,
  onShuffle,
}: AssistantSheetProps) {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  const sheetHeight = Math.min(
    Math.max(Math.round(height * 0.82), 600),
    Math.min(height - 12, 730),
  );
  const compact = sheetHeight < 640;
  const closedY = sheetHeight + 64;
  const sheetWidth = Math.min(width, 480);
  const bottomInset = Platform.OS === 'web' ? 24 : Math.max(insets.bottom, 12);

  const translateY = useSharedValue(closedY);
  const backdropOpacity = useSharedValue(0);
  const dragStartY = useSharedValue(0);
  const wasOpen = useRef(false);

  useEffect(() => {
    if (open) {
      translateY.value = withSpring(0, { damping: 25, stiffness: 190, mass: 0.9 });
      backdropOpacity.value = withTiming(0.58, {
        duration: 280,
        easing: Easing.out(Easing.cubic),
      });
    } else if (wasOpen.current) {
      translateY.value = withTiming(closedY, {
        duration: 270,
        easing: Easing.out(Easing.cubic),
      });
      backdropOpacity.value = withTiming(0, {
        duration: 210,
        easing: Easing.out(Easing.cubic),
      });
    } else {
      translateY.value = closedY;
      backdropOpacity.value = 0;
    }
    wasOpen.current = open;
  }, [backdropOpacity, closedY, open, translateY]);

  const playCloseHaptic = useCallback(() => {
    haptics.close();
  }, []);

  const dismissFromGesture = useCallback(() => {
    onGestureDismiss();
  }, [onGestureDismiss]);

  const pan = usePanGesture(
    useMemo(
      () => ({
        enabled: open,
        activeOffsetY: 6,
        failOffsetX: [-24, 24] as [number, number],
        onActivate: () => {
          'worklet';
          dragStartY.value = translateY.value;
        },
        onUpdate: (event) => {
          'worklet';
          const next = dragStartY.value + event.translationY;
          translateY.value = next < 0 ? next * 0.16 : next;
          backdropOpacity.value = interpolate(
            next,
            [0, sheetHeight],
            [0.58, 0],
            Extrapolation.CLAMP,
          );
        },
        onDeactivate: (event) => {
          'worklet';
          const threshold = Math.min(140, sheetHeight * 0.22);
          const shouldClose = translateY.value > threshold || event.velocityY > 820;

          if (shouldClose) {
            scheduleOnRN(playCloseHaptic);
            translateY.value = withTiming(
              closedY,
              { duration: 240, easing: Easing.out(Easing.cubic) },
              (finished) => {
                if (finished) {
                  scheduleOnRN(dismissFromGesture);
                }
              },
            );
            backdropOpacity.value = withTiming(0, {
              duration: 200,
              easing: Easing.out(Easing.cubic),
            });
          } else {
            translateY.value = withSpring(0, { damping: 26, stiffness: 230, mass: 0.85 });
            backdropOpacity.value = withTiming(0.58, { duration: 180 });
          }
        },
      }),
      [
        backdropOpacity,
        closedY,
        dismissFromGesture,
        dragStartY,
        open,
        playCloseHaptic,
        sheetHeight,
        translateY,
      ],
    ),
  );

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: backdropOpacity.value,
  }));

  const sheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <View
      pointerEvents={open ? 'auto' : 'none'}
      style={styles.overlay}
      accessibilityElementsHidden={!open}
      importantForAccessibility={open ? 'auto' : 'no-hide-descendants'}
    >
      <Animated.View style={[styles.backdrop, backdropStyle]}>
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel="Zamknij panel asystenta"
        />
      </Animated.View>

      <GestureDetector gesture={pan} touchAction="none">
        <Animated.View
          style={[
            styles.sheet,
            {
              width: sheetWidth,
              height: sheetHeight,
              paddingBottom: bottomInset,
            },
            sheetStyle,
          ]}
          accessibilityViewIsModal={open}
          testID="assistant-sheet"
        >
          <View style={styles.handleZone}>
            <View style={styles.handle} />
          </View>

          <View style={[styles.header, compact && styles.headerCompact]}>
            <View style={styles.assistantBadge}>
              <View style={styles.assistantMark}>
                <Sparkles size={12} color={colors.ink} strokeWidth={2.4} />
              </View>
              <Text style={styles.assistantName}>ASYSTENT AUTOFIXER</Text>
            </View>

            <PressableScale
              onPress={onClose}
              pressedScale={0.92}
              style={styles.closeButton}
              accessibilityRole="button"
              accessibilityLabel="Zamknij panel asystenta"
              hitSlop={8}
              testID="assistant-close"
            >
              <X size={17} color={colors.ink} strokeWidth={2.3} />
            </PressableScale>
          </View>

          <View style={styles.content}>
            {insight ? (
              <Animated.View
                key={`${insight.id}-${playToken}`}
                entering={FadeIn.duration(220)}
                style={styles.contentBlock}
              >
                <Animated.View entering={FadeInDown.delay(30).duration(280)}>
                  <View style={styles.metaRow}>
                    <Text style={styles.category}>{insight.category.toUpperCase()}</Text>
                    <View style={styles.metaDot} />
                    <Text style={styles.tag}>{insight.tag}</Text>
                  </View>

                  <Text
                    style={[styles.title, compact && styles.titleCompact]}
                    numberOfLines={2}
                    testID="insight-title"
                  >
                    {insight.title}
                  </Text>
                  <Text
                    style={[styles.body, compact && styles.bodyCompact]}
                    numberOfLines={4}
                    testID="insight-body"
                  >
                    {insight.body}
                  </Text>
                </Animated.View>

                <Animated.View
                  entering={FadeIn.delay(90).duration(300)}
                  style={[styles.imageWrap, { height: compact ? 104 : 130 }]}
                >
                  <Image
                    source={insightImages[insight.image]}
                    style={StyleSheet.absoluteFill}
                    contentFit="cover"
                    transition={220}
                    accessibilityLabel={`Zdjęcie ilustrujące: ${insight.category}`}
                  />
                  <LinearGradient
                    colors={['rgba(10, 14, 12, 0)', 'rgba(10, 14, 12, 0.64)']}
                    locations={[0.35, 1]}
                    style={StyleSheet.absoluteFill}
                  />
                  <View style={styles.imageChip}>
                    <Sparkles size={11} color={colors.lime} strokeWidth={2.4} />
                    <Text style={styles.imageChipText}>Przykładowa wskazówka asystenta</Text>
                  </View>
                </Animated.View>

                <Animated.View entering={FadeIn.delay(150).duration(320)}>
                  <ForecastChart forecast={forecast} playToken={playToken} compact={compact} />
                </Animated.View>
              </Animated.View>
            ) : null}
          </View>

          <View style={[styles.footer, compact && styles.footerCompact]}>
            <PressableScale
              onPress={onShuffle}
              pressedScale={0.975}
              style={styles.shuffleButton}
              accessibilityRole="button"
              accessibilityLabel="Pokaż inną wskazówkę"
              accessibilityHint="Losuje kolejną wskazówkę, inną niż obecna"
              testID="assistant-shuffle"
            >
              <Shuffle size={16} color={colors.lime} strokeWidth={2.3} />
              <Text style={styles.shuffleText}>Pokaż inną wskazówkę</Text>
            </PressableScale>
            <Text style={[styles.hint, compact && styles.hintCompact]}>
              Pociągnij w dół, aby zamknąć
            </Text>
          </View>
        </Animated.View>
      </GestureDetector>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 50,
    elevation: 50,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.backdrop,
  },
  sheet: {
    backgroundColor: colors.canvas,
    borderTopLeftRadius: radii.sheet,
    borderTopRightRadius: radii.sheet,
    overflow: 'hidden',
    ...shadows.sheet,
  },
  handleZone: {
    paddingTop: 10,
    paddingBottom: 6,
    alignItems: 'center',
  },
  handle: {
    width: 40,
    height: 4.5,
    borderRadius: 3,
    backgroundColor: '#C9C0B1',
  },
  header: {
    paddingHorizontal: 20,
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerCompact: {
    height: 40,
  },
  assistantBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  assistantMark: {
    width: 26,
    height: 26,
    borderRadius: 9,
    backgroundColor: colors.lime,
    alignItems: 'center',
    justifyContent: 'center',
  },
  assistantName: {
    fontFamily: fonts.bodyBold,
    fontSize: 9.5,
    lineHeight: 13,
    letterSpacing: 1.45,
    color: colors.inkSoft,
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(18, 23, 19, 0.06)',
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 2,
  },
  contentBlock: {
    gap: 10,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginBottom: 5,
  },
  category: {
    fontFamily: fonts.bodyBold,
    fontSize: 9.5,
    lineHeight: 13,
    letterSpacing: 1.4,
    color: colors.orangeDeep,
  },
  metaDot: {
    width: 3,
    height: 3,
    borderRadius: 1.5,
    backgroundColor: colors.lineStrong,
  },
  tag: {
    fontFamily: fonts.bodyMedium,
    fontSize: 11,
    lineHeight: 14,
    color: colors.inkMuted,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 21,
    lineHeight: 27,
    letterSpacing: -0.5,
    color: colors.ink,
  },
  titleCompact: {
    fontSize: 19.5,
    lineHeight: 24,
  },
  body: {
    marginTop: 5,
    fontFamily: fonts.body,
    fontSize: 13,
    lineHeight: 18.5,
    color: colors.inkMuted,
  },
  bodyCompact: {
    marginTop: 4,
    fontSize: 12.5,
    lineHeight: 17,
  },
  imageWrap: {
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: colors.darkCard,
  },
  imageChip: {
    position: 'absolute',
    left: 10,
    bottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: radii.pill,
    backgroundColor: 'rgba(12, 17, 14, 0.72)',
  },
  imageChipText: {
    fontFamily: fonts.bodySemiBold,
    fontSize: 10.5,
    lineHeight: 13,
    color: colors.cream,
    letterSpacing: 0.1,
  },
  footer: {
    marginTop: 'auto',
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  footerCompact: {
    paddingTop: 8,
  },
  shuffleButton: {
    height: 50,
    borderRadius: 18,
    backgroundColor: colors.ink,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  shuffleText: {
    fontFamily: fonts.display,
    fontSize: 14,
    lineHeight: 18,
    letterSpacing: -0.15,
    color: colors.cream,
  },
  hint: {
    marginTop: 8,
    textAlign: 'center',
    fontFamily: fonts.bodyMedium,
    fontSize: 11,
    lineHeight: 15,
    color: colors.inkMuted,
    letterSpacing: 0.1,
  },
  hintCompact: {
    marginTop: 5,
    fontSize: 10.5,
    lineHeight: 14,
  },
});
