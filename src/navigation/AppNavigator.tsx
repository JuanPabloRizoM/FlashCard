import { useMemo } from 'react';
import { Platform, useWindowDimensions } from 'react-native';
import { NavigationContainer, getFocusedRouteNameFromRoute, type Theme as NavigationTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { useAppSettings } from '../features/settings/AppSettingsProvider';
import { TabBarIcon } from '../ui/components/navigation/TabBarIcon';
import { CardsScreen } from '../ui/screens/CardsScreen';
import { DecksScreen } from '../ui/screens/DecksScreen';
import { SettingsScreen } from '../ui/screens/SettingsScreen';
import { useAppStrings } from '../ui/strings';
import { spacing, typography, useThemeColors } from '../ui/theme';
import { StudyNavigator } from './StudyNavigator';
import type { RootTabParamList } from './types';

const Tab = createBottomTabNavigator<RootTabParamList>();

export function AppNavigator() {
  const { resolvedTheme } = useAppSettings();
  const colors = useThemeColors();
  const strings = useAppStrings();
  const { width } = useWindowDimensions();
  const isDesktop = Platform.OS === 'web' && width >= 900;
  const tabBarStyle = isDesktop
    ? {
        backgroundColor: colors.surfaceMuted,
        borderRightColor: colors.border,
        borderRightWidth: 1,
        borderTopWidth: 0,
        width: 232,
        minWidth: 232,
        paddingHorizontal: 12,
        paddingTop: 28
      }
    : {
        position: 'absolute' as const,
        bottom: 12,
        left: 14,
        right: 14,
        height: 72,
        borderRadius: 999,
        borderTopWidth: 0,
        borderWidth: 1,
        borderColor: colors.border,
        backgroundColor: colors.surface,
        paddingTop: spacing.xs,
        paddingBottom: spacing.xs,
        shadowColor: colors.shadow,
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.24,
        shadowRadius: 24,
        elevation: 8
      };

  const navigationTheme = useMemo<NavigationTheme>(
    () => ({
      dark: resolvedTheme === 'dark',
      colors: {
        primary: colors.primary,
        background: colors.background,
        card: colors.surface,
        text: colors.textPrimary,
        border: colors.border,
        notification: colors.error
      },
      fonts: {
        regular: { fontFamily: 'System', fontWeight: '400' },
        medium: { fontFamily: 'System', fontWeight: '500' },
        bold: { fontFamily: 'System', fontWeight: '700' },
        heavy: { fontFamily: 'System', fontWeight: '800' }
      }
    }),
    [colors, resolvedTheme]
  );

  return (
    <NavigationContainer theme={navigationTheme}>
      <Tab.Navigator
        screenOptions={{
          tabBarPosition: isDesktop ? 'left' : 'bottom',
          tabBarVariant: isDesktop ? 'material' : 'uikit',
          headerShown: false,
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.textMuted,
          tabBarActiveBackgroundColor: colors.primarySoft,
          tabBarItemStyle: isDesktop ? { borderRadius: 14, marginVertical: 3 } : { borderRadius: 999 },
          tabBarHideOnKeyboard: true,
          tabBarLabelStyle: {
            fontSize: typography.overline,
            fontWeight: '700',
            marginBottom: isDesktop ? 0 : spacing.xs
          },
          tabBarStyle
        }}
      >
        <Tab.Screen
          name="Decks"
          component={DecksScreen}
          options={{
            title: strings.tabs.decks,
            tabBarLabel: strings.tabs.decks,
            tabBarIcon: ({ color, focused }) => <TabBarIcon color={color} focused={focused} name="decks" />
          }}
        />
        <Tab.Screen
          name="Cards"
          component={CardsScreen}
          options={{
            title: strings.tabs.cards,
            tabBarLabel: strings.tabs.cards,
            tabBarIcon: ({ color, focused }) => <TabBarIcon color={color} focused={focused} name="cards" />
          }}
        />
        <Tab.Screen
          name="Study"
          component={StudyNavigator}
          options={({ route }) => {
            const focusedRouteName = getFocusedRouteNameFromRoute(route) ?? 'StudyDashboard';
            const isDashboardRoute = focusedRouteName === 'StudyDashboard';

            return {
              headerShown: false,
              title: strings.tabs.study,
              tabBarLabel: strings.tabs.study,
              tabBarIcon: ({ color, focused }) => <TabBarIcon color={color} focused={focused} name="study" />,
              tabBarStyle: isDashboardRoute ? tabBarStyle : { display: 'none' }
            };
          }}
        />
        <Tab.Screen
          name="Settings"
          component={SettingsScreen}
          options={{
            title: strings.tabs.settings,
            tabBarLabel: strings.tabs.settings,
            tabBarIcon: ({ color, focused }) => <TabBarIcon color={color} focused={focused} name="settings" />
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
