import { useEffect } from 'react';
import { Text, useWindowDimensions, View } from 'react-native';
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

import { BoxLogo } from '@/features/home/components/box-logo';

import { styles } from './styles';

/** Portada animada: la caja flota y un camión recorre la calle sin parar. */
export function AnimatedHero() {
  const { width } = useWindowDimensions();
  const roadWidth = Math.min(width, 720);
  const float = useSharedValue(0);
  const drive = useSharedValue(0);

  useEffect(() => {
    float.set(
      withRepeat(withTiming(1, { duration: 1600, easing: Easing.inOut(Easing.quad) }), -1, true),
    );
    drive.set(withRepeat(withTiming(1, { duration: 5200, easing: Easing.linear }), -1, false));
  }, [drive, float]);

  const boxStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: interpolate(float.get(), [0, 1], [0, -16]) },
      { rotateZ: `${interpolate(float.get(), [0, 1], [-2, 2])}deg` },
    ],
  }));
  const shadowStyle = useAnimatedStyle(() => ({
    opacity: interpolate(float.get(), [0, 1], [0.35, 0.15]),
    transform: [{ scaleX: interpolate(float.get(), [0, 1], [1, 0.75]) }],
  }));
  const truckStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: interpolate(drive.get(), [0, 1], [-70, roadWidth + 20]) }],
  }));

  return (
    <View style={styles.container}>
      <Animated.View style={boxStyle}>
        <BoxLogo />
      </Animated.View>
      <Animated.View style={[styles.shadow, shadowStyle]} />

      <View style={styles.road}>
        <Animated.View style={[styles.truck, truckStyle]}>
          <Text style={styles.truckEmoji}>🚚</Text>
        </Animated.View>
        <View style={styles.roadLine} />
      </View>
    </View>
  );
}
