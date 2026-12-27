import { useEffect, useRef, type ReactNode } from 'react';
import { Animated, Platform, type StyleProp, type ViewStyle, useWindowDimensions } from 'react-native';

type QuickModalSurfaceProps = {
  children: ReactNode;
  origin?: { x: number; y: number } | null;
  style?: StyleProp<ViewStyle>;
  visible: boolean;
};

export function QuickModalSurface({ children, origin, style, visible }: QuickModalSurfaceProps) {
  const { width, height } = useWindowDimensions();
  const isDesktop = Platform.OS === 'web' && width >= 900;
  const translateX = isDesktop && origin != null ? origin.x - width / 2 : 0;
  const translateY = isDesktop && origin != null ? origin.y - height / 2 : isDesktop ? 8 : 28;
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!visible) {
      progress.setValue(0);
      return;
    }
    const reduceMotion =
      Platform.OS === 'web' &&
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      progress.setValue(1);
      return;
    }
    Animated.timing(progress, {
      toValue: 1,
      duration: 160,
      useNativeDriver: Platform.OS !== 'web'
    }).start();
  }, [progress, visible]);

  return (
    <Animated.View
      style={[
        style,
        {
          opacity: progress,
          transform: [
            { translateX: progress.interpolate({ inputRange: [0, 1], outputRange: [translateX, 0] }) },
            { translateY: progress.interpolate({ inputRange: [0, 1], outputRange: [translateY, 0] }) },
            { scale: progress.interpolate({ inputRange: [0, 1], outputRange: [isDesktop ? 0.96 : 0.99, 1] }) }
          ]
        }
      ]}
    >
      {children}
    </Animated.View>
  );
}
