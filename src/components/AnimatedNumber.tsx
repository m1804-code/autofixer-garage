import React, { useEffect, useState } from 'react';
import { Text, type StyleProp, type TextStyle } from 'react-native';
import Animated, {
  Easing,
  runOnJS,
  useAnimatedReaction,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

interface AnimatedNumberProps {
  value: number;
  style?: StyleProp<TextStyle>;
}

/**
 * Counts from the current value to the new score on the UI thread and mirrors
 * the rounded number into a Text node without re-rendering the screen tree.
 */
export function AnimatedNumber({ value, style }: AnimatedNumberProps) {
  const animated = useSharedValue(0);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    animated.value = withTiming(value, {
      duration: 900,
      easing: Easing.out(Easing.cubic),
    });
  }, [animated, value]);

  useAnimatedReaction(
    () => Math.round(animated.value),
    (current, previous) => {
      if (current !== previous) {
        runOnJS(setDisplay)(current);
      }
    },
    [],
  );

  return <Text style={style}>{display}</Text>;
}
