# Motion and Performance

Animation must explain something: feedback, progress, or where things came from. If not, leave it out.

## Budget (the app must never hang)
- At most one main animation on screen at a time, plus touch feedback.
- Animate `transform` and `opacity`. Avoid animating width, height or margins.
- No endless animation except a loading indicator; stop it when the screen loses focus.
- Stagger only the first few list items, once. Never every row while scrolling.
- Do not delay a tap or navigation to finish decoration.
- With Reanimated, do not call React state updates every frame and do not read `.value` during render.

| Type | Duration |
|---|---|
| Touch feedback | 80-140 ms |
| Small state change | 120-200 ms |
| Fade in content | 160-240 ms |
| Screen or modal | 220-360 ms (prefer the navigator's native one) |

Use springs for dragging and swiping, timing curves for planned changes.
Respect "reduce motion": use a short fade or no animation.

## Motion table (fill for each animation)
| Name | Trigger | From → to | Time | If cancelled | Reduced motion |
|---|---|---|---|---|---|

## Simple example
```tsx
// PressableScale.tsx - a button that shrinks slightly while pressed.
import React from 'react';
import { Pressable, PressableProps } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

export const PressableScale = ({ children, ...props }: PressableProps & { children: React.ReactNode }) => {
  // Lives on the UI thread, so it stays smooth even when JavaScript is busy.
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  return (
    <Pressable
      {...props}
      onPressIn={(event) => {
        scale.value = withTiming(0.97, { duration: 100 });
        props.onPressIn?.(event);
      }}
      onPressOut={(event) => {
        scale.value = withTiming(1, { duration: 120 });
        props.onPressOut?.(event);
      }}>
      <Animated.View style={animatedStyle}>{children}</Animated.View>
    </Pressable>
  );
};
```
`withTiming` follows the system reduce-motion setting by default. Confirm this for the installed version.

## Fast loading
- Show the screen frame first, then data (skeleton or spinner).
- Long lists use FlatList (or the list library already installed), with stable keys. Never `map` hundreds of rows in a ScrollView.
- Load images at display size, with a placeholder.
- Fetch only what the screen needs; use pagination.
- Do heavy work outside render; add `useMemo` / `useCallback` only where it fixes a measured problem.
- Judge speed in a **release build on a low-end Android phone**, not only the simulator.

## Gestures
- The dragged item stays under the finger; settle with a spring on release.
- Every gesture can be cancelled or reversed safely.
- Check that swipe, scroll, keyboard and navigation back gestures do not fight.
- Use haptics only for meaningful events and only if the project supports it.

## Full specification for important animations
Name · Trigger · From → to · Properties · Duration or spring · Easing · Gesture link · Completion and cancel · Reduced motion · Performance note

## Check after building
Rapid taps, interrupted gesture, back during animation, slow network, low-end Android in release mode.
