import type { ReactNode } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { APP_NAME } from '../../../core/types/settings';
import { spacing, typography, useThemedStyles, type ThemeColors } from '../../theme';

type AuthScaffoldProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
  onBack?: () => void;
  backLabel?: string;
  footer?: ReactNode;
};

export function AuthScaffold({ title, subtitle, children, onBack, backLabel, footer }: AuthScaffoldProps) {
  const styles = useThemedStyles(createStyles);
  const { width } = useWindowDimensions();
  const isDesktop = Platform.OS === 'web' && width >= 900;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={[styles.shell, isDesktop ? styles.shellDesktop : null]}>
          <View style={[styles.columns, isDesktop ? styles.columnsDesktop : null]}>
            <View style={[styles.heroCard, isDesktop ? styles.heroCardDesktop : null]}>
              <View style={styles.heroTopRow}>
                <View style={styles.heroBadge}>
                  <Text style={styles.heroBadgeLabel}>{APP_NAME}</Text>
                </View>
              </View>
              <Text style={styles.title}>{title}</Text>
              <Text style={styles.subtitle}>{subtitle}</Text>
            </View>

            <View style={[styles.formCard, isDesktop ? styles.formCardDesktop : null]}>
              {onBack != null && backLabel != null ? (
                <Pressable accessibilityRole="button" onPress={onBack} style={styles.backButton}>
                  <Text style={styles.backButtonLabel}>{backLabel}</Text>
                </Pressable>
              ) : null}
              {children}
            </View>
          </View>

          {footer != null ? <View style={styles.footerWrap}>{footer}</View> : null}
        </View>
      </ScrollView>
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
      paddingHorizontal: 18,
      paddingTop: spacing.l,
      paddingBottom: spacing.xl
    },
    shell: {
      alignSelf: 'center',
      gap: spacing.m,
      maxWidth: 600,
      width: '100%'
    },
    shellDesktop: {
      maxWidth: 1040,
      paddingTop: 60
    },
    columns: {
      gap: spacing.m
    },
    columnsDesktop: {
      alignItems: 'stretch',
      flexDirection: 'row',
      gap: spacing.xl
    },
    heroCard: {
      backgroundColor: colors.primarySoft,
      borderColor: colors.border,
      borderRadius: 36,
      borderWidth: 1,
      gap: spacing.s,
      paddingHorizontal: spacing.l,
      paddingVertical: spacing.xl
    },
    heroCardDesktop: {
      flex: 1,
      justifyContent: 'center',
      minHeight: 480
    },
    heroTopRow: {
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'space-between'
    },
    heroBadge: {
      alignSelf: 'flex-start',
      backgroundColor: colors.primarySoft,
      borderColor: colors.primary,
      borderRadius: 999,
      borderWidth: 1,
      paddingHorizontal: spacing.s,
      paddingVertical: spacing.xs
    },
    heroBadgeLabel: {
      color: colors.primary,
      fontSize: typography.overline,
      fontWeight: '700',
      letterSpacing: 0.3,
      textTransform: 'uppercase'
    },
    title: {
      color: colors.textPrimary,
      fontSize: typography.hero,
      fontWeight: '800',
      letterSpacing: -1.2
    },
    subtitle: {
      color: colors.textSecondary,
      fontSize: typography.bodySmall,
      lineHeight: 22,
      maxWidth: 440
    },
    formCard: {
      backgroundColor: colors.surface,
      borderColor: colors.border,
      borderRadius: 32,
      borderWidth: 1,
      gap: spacing.m,
      padding: spacing.l
    },
    formCardDesktop: {
      flex: 1,
      justifyContent: 'center',
      padding: spacing.xl
    },
    backButton: {
      alignSelf: 'flex-start',
      backgroundColor: colors.surfaceMuted,
      borderColor: colors.border,
      borderRadius: 999,
      borderWidth: 1,
      paddingHorizontal: spacing.s,
      paddingVertical: spacing.xs
    },
    backButtonLabel: {
      color: colors.primary,
      fontSize: typography.bodySmall,
      fontWeight: '700'
    },
    footerWrap: {
      paddingHorizontal: spacing.s,
      paddingBottom: spacing.s
    }
  });
