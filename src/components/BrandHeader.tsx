import { Sparkles } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { colors, fonts } from '../theme/tokens';

type BrandHeaderProps = {
  initials: string;
};

export function BrandHeader({ initials }: BrandHeaderProps) {
  return (
    <View style={styles.row}>
      <View style={styles.brand}>
        <View style={styles.mark}>
          <Sparkles size={16} color={colors.ink} strokeWidth={2.4} />
        </View>
        <Text style={styles.wordmark} allowFontScaling={false}>
          autofixer
        </Text>
        <View style={styles.tag}>
          <Text style={styles.tagText}>GARAŻ</Text>
        </View>
      </View>
      <View
        style={styles.avatar}
        accessible
        accessibilityLabel={`Profil kierowcy, ${initials}`}
      >
        <Text style={styles.avatarText}>{initials}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 40,
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  mark: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: colors.orange,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wordmark: {
    fontFamily: fonts.displayBold,
    fontSize: 19,
    letterSpacing: -0.6,
    color: colors.ink,
  },
  tag: {
    marginLeft: 2,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: colors.lineStrong,
  },
  tagText: {
    fontFamily: fonts.bodyBold,
    fontSize: 8.5,
    letterSpacing: 1.2,
    color: colors.inkSoft,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.dark,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.card,
  },
  avatarText: {
    fontFamily: fonts.display,
    fontSize: 12,
    letterSpacing: 0.3,
    color: colors.cream,
  },
});
