import { BatteryFull, Wifi } from 'lucide-react-native';
import React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';

import { colors, fonts } from '../theme/tokens';

/**
 * The browser build has no native status bar. These two tiny chrome pieces
 * make Expo Web previews look like a phone screen (and are no-ops on iOS/Android,
 * where the real system status bar and home indicator take over).
 */
export function WebStatusBar() {
  if (Platform.OS !== 'web') return null;

  return (
    <View pointerEvents="none" style={styles.statusBar}>
      <Text style={styles.time}>9:41</Text>
      <View style={styles.statusIcons}>
        <Wifi size={15} color={colors.ink} strokeWidth={2.4} />
        <BatteryFull size={20} color={colors.ink} strokeWidth={2.1} />
      </View>
    </View>
  );
}

export function WebHomeIndicator() {
  if (Platform.OS !== 'web') return null;

  return (
    <View pointerEvents="none" style={styles.homeIndicatorWrap}>
      <View style={styles.homeIndicator} />
    </View>
  );
}

const styles = StyleSheet.create({
  statusBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 52,
    paddingHorizontal: 27,
    paddingTop: 14,
    backgroundColor: colors.canvas,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 70,
  },
  time: {
    fontFamily: fonts.bodyBold,
    fontSize: 14,
    lineHeight: 18,
    color: colors.ink,
    letterSpacing: 0.1,
  },
  statusIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  homeIndicatorWrap: {
    position: 'absolute',
    bottom: 7,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 80,
  },
  homeIndicator: {
    width: 124,
    height: 5,
    borderRadius: 3,
    backgroundColor: 'rgba(18, 23, 19, 0.72)',
  },
});
