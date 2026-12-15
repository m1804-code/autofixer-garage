import * as Haptics from 'expo-haptics';

/**
 * Small, fire-and-forget haptic helpers. On simulators and browsers expo-haptics
 * may reject or no-op; the UI must never depend on vibration succeeding.
 */
function run(effect: () => Promise<void>): void {
  effect().catch(() => undefined);
}

export const haptics = {
  /** Drawer rises into view. */
  open: () => run(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)),
  /** Drawer is dismissed (button, backdrop, Android back or gesture commit). */
  close: () => run(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)),
  /** A new random insight is drawn. */
  select: () => run(() => Haptics.selectionAsync()),
  /** A care-plan item was just completed. */
  success: () => run(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success)),
  /** A care-plan item was re-opened or a small toggle changed. */
  toggle: () => run(() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Soft)),
};
