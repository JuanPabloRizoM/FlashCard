import { ReactNode } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Platform, StyleSheet, Text, View, useWindowDimensions } from 'react-native';

import { spacing, typography, useThemedStyles, type ThemeColors } from '../../theme';

type ScreenContainerProps = {
  title: string;
  subtitle?: string;
  children?: ReactNode;
};

export function ScreenContainer({ title, subtitle, children }: ScreenContainerProps) {
  const styles = useThemedStyles(createStyles);
  const { width } = useWindowDimensions();
  const isDesktop = Platform.OS === 'web' && width >= 900;
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={[styles.content, isDesktop ? styles.contentDesktop : styles.contentMobile]}>
        <View style={styles.header}>
          <Text style={styles.title}>{title}</Text>
          {subtitle != null && subtitle.length > 0 ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        </View>
        {children}
      </View>
    </SafeAreaView>
  );
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background
  },
  content: {
    flex: 1,
    alignSelf: 'center',
    maxWidth: 1180,
    width: '100%',
    gap: spacing.l
  },
  contentMobile: {
    paddingHorizontal: 18,
    paddingTop: spacing.l,
    paddingBottom: 100
  },
  contentDesktop: {
    paddingHorizontal: spacing.xxl,
    paddingTop: spacing.xxl,
    paddingBottom: spacing.xl
  },
  header: {
    gap: spacing.s
  },
  title: {
    color: colors.textPrimary,
    fontSize: typography.hero,
    fontWeight: '700',
    letterSpacing: -1.2
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: typography.bodySmall,
    lineHeight: 22,
    maxWidth: 520
  }
});
