import { useEffect, useRef, type ReactNode } from 'react';
import { Animated, Platform, type StyleProp, type View, type ViewStyle } from 'react-native';

type RevealOnScrollProps = {
  children: ReactNode;
  delay?: number;
  style?: StyleProp<ViewStyle>;
};

export function RevealOnScroll({ children, delay = 0, style }: RevealOnScrollProps) {
  const shouldAnimate =
    Platform.OS === 'web' &&
    typeof window !== 'undefined' &&
    typeof IntersectionObserver !== 'undefined' &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const progress = useRef(new Animated.Value(shouldAnimate ? 0 : 1)).current;
  const elementRef = useRef<View>(null);

  useEffect(() => {
    if (!shouldAnimate) {
      progress.setValue(1);
      return;
    }

    const element = elementRef.current as unknown as Element | null;
    if (element == null) {
      progress.setValue(1);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        Animated.timing(progress, {
          toValue: 1,
          duration: 260,
          delay: Math.min(delay, 180),
          useNativeDriver: false
        }).start();
        observer.disconnect();
      },
      { threshold: 0.12 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [delay, progress, shouldAnimate]);

  return (
    <Animated.View
      ref={elementRef}
      style={[
        style,
        {
          opacity: progress,
          transform: [{ translateY: progress.interpolate({ inputRange: [0, 1], outputRange: [18, 0] }) }]
        }
      ]}
    >
      {children}
    </Animated.View>
  );
}
