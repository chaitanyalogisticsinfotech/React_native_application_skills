# Design

## Before designing
Read the app's theme, components and navigation. Extend them; do not start a new visual style.

## References
- Use screenshots or files the owner gives. Mobbin (https://mobbin.com/) and Dribbble are good for ideas.
- If a page cannot be opened or you only got text, say so and ask for screenshots. Never describe a design you have not seen.
- Borrow principles (spacing, hierarchy, flow). Do not copy another product's screens, brand or assets.
- Dribbble shots are often concepts: check that the idea works with real data, long text and small phones.

## Write a short brief first
1. User goal
2. Flow: entry → action → feedback → exit
3. Screen layout and main action
4. States: default, pressed, disabled, loading, empty, error, offline, success
5. Motion table (see motion-performance.md)
6. Accessibility

## Must work on every device
- Safe areas and notches; Android edge-to-edge and hardware back
- Flexbox and percentages over fixed widths and heights
- Keyboard never covers the input or main button
- Large system font sizes do not cut text
- Small phone, large phone and tablet (if supported)
- Touch targets at least 44pt (iOS) / 48dp (Android), with accessibility labels

## Avoid the generic AI look
No random gradients, glow, blur, extra cards or emoji used as icons.

## Studying references (when you can see them)
Compare 3-5 examples of the same task (for example "checkout", "empty state", "bottom sheet").
For each note: user goal, trigger, start and end state, layout, motion, error states, what to adapt, what not to copy.
Separate what you observed from what you recommend. A still image tells you nothing certain about motion.

## Answer format for a design request
1. Understanding: user goal and project limits
2. Reference findings (with links)
3. Proposed screens, flow and states
4. Motion table
5. Implementation plan: components reused, files changed, risks
6. Wait for approval before coding

## Quality gate
Does it solve the user's problem? Does it match the app? Does every animation have a purpose?
Are all states and exits covered? Does it work on both platforms and with accessibility settings?
