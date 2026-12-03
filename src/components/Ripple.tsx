import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  measure,
  useAnimatedRef,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

const RIPPLE_DURATION = 400;

interface RippleProps {
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  children: React.ReactNode;
}

const Ripple: React.FC<RippleProps> = ({ style, onPress, children }) => {
  const centerX = useSharedValue(0);
  const centerY = useSharedValue(0);
  const scale = useSharedValue(0);

  const aRef = useAnimatedRef<View>();
  const width = useSharedValue(0);
  const height = useSharedValue(0);

  const rippleOpacity = useSharedValue(1);

  const runTapAfterRipple = () => {
    if (onPress) setTimeout(onPress, RIPPLE_DURATION - 300);
  };

  const tapGesture = Gesture.Tap()
    .maxDistance(8)
    .maxDeltaX(8)
    .maxDeltaY(8)
    .maxDuration(500)
    .onBegin(() => {
      rippleOpacity.value = 0;
      scale.value = 0;
    })
    .onEnd((tapEvent, success) => {
      if (!success) return;

      const layout = measure(aRef);
      width.value = layout?.width ?? 0;
      height.value = layout?.height ?? 0;

      centerX.value = tapEvent.x;
      centerY.value = tapEvent.y;
      rippleOpacity.value = 1;
      scale.value = 0;
      scale.value = withTiming(1, { duration: RIPPLE_DURATION });

      scheduleOnRN(runTapAfterRipple);
    })
    .onFinalize(() => {
      rippleOpacity.value = withTiming(0, { duration: RIPPLE_DURATION });
    });

  const rStyle = useAnimatedStyle(() => {
    const circleRadius = Math.sqrt(width.value ** 2 + height.value ** 2);

    const translateX = centerX.value - circleRadius;
    const translateY = centerY.value - circleRadius;

    return {
      width: circleRadius * 2,
      height: circleRadius * 2,
      borderRadius: circleRadius,
      opacity: rippleOpacity.value,
      backgroundColor: 'rgba(0,0,0,0.5)',
      position: 'absolute',
      top: 0,
      left: 0,
      transform: [
        { translateX },
        { translateY },
        {
          scale: scale.value,
        },
      ],
    };
  });

  return (
    <GestureDetector gesture={tapGesture}>
      <Animated.View ref={aRef} style={[style, { overflow: 'hidden' }]}>
        {children}
        <Animated.View style={rStyle} />
      </Animated.View>
    </GestureDetector>
  );
};

export default Ripple;