# Responsive UI

One layout must work on small phones, large phones and tablets (if supported).

## Rules
- Use flexbox first. Avoid fixed heights for content and text.
- Use `useWindowDimensions`, not `Dimensions.get` saved once, so rotation and split screen update.
- Use safe area insets for notches and the home bar.
- Screens with forms scroll and move above the keyboard.
- Allow system font scaling. Test with large text.
- On wide screens limit the content width instead of stretching it.
- Do not multiply every size by the screen width; spacing comes from the theme.
- Images keep their shape with `aspectRatio`.

## Example
```ts
// useLayout.ts - tells a screen how much room it has.
import { useWindowDimensions } from 'react-native';

export const useLayout = () => {
  const { width, height } = useWindowDimensions();

  // 600 and above is treated as a tablet or an unfolded phone.
  const isTablet = width >= 600;

  return {
    isTablet,
    isLandscape: width > height,
    columns: isTablet ? 2 : 1,
    // Keeps lines readable on very wide screens.
    contentWidth: Math.min(width, 640),
  };
};
```
A FlatList needs a new `key` when `numColumns` changes.

## Check on
Small Android phone, large iPhone, tablet if supported, landscape if supported, large font, dark mode, keyboard open.
