# Design System Specification: The Ethereal Archive

## 1. Overview & Creative North Star
**Creative North Star: The Ethereal Archive**
Most Lost & Found applications feel like cluttered digital basements. This design system rejects that chaos. We are building "The Ethereal Archive"—a high-end, editorial-inspired experience that treats lost items with the care of a curated gallery. 

The aesthetic is characterized by **Soft Minimalism**. We move beyond standard templates by utilizing intentional asymmetry, expansive breathing room (whitespace), and a sophisticated layering of tonal blues. By prioritizing "air" over "lines," we create a sense of calm and clarity for users who are often in a state of stress.

## 2. Color Strategy & Surface Logic
While the brand identity is anchored in Light Blue and White, we use the full depth of the provided Tonal Palette to ensure accessibility and premium feel.

### The "No-Line" Rule
**Explicit Instruction:** Designers are prohibited from using 1px solid borders to section off content. 
*   **The Technique:** Boundaries must be defined solely through background color shifts. For example, a `surface-container-low` card should sit on a `surface` background. 
*   **The Goal:** This creates a seamless, modern interface that feels "carved" rather than "constructed."

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers, like stacked sheets of fine vellum.
*   **Base:** `surface` (#f7f9fb)
*   **Secondary Sections:** `surface-container-low` (#f2f4f6)
*   **Actionable Cards:** `surface-container-lowest` (#ffffff) for maximum "pop" and perceived elevation.
*   **Nesting:** When placing an element inside a card, use a *lower* tier (e.g., `surface-container-high`) to create a "recessed" area for metadata or input fields.

### The "Glass & Gradient" Rule
To prevent the UI from feeling "flat" or "cheap":
*   **Glassmorphism:** For floating headers or navigation bars, use `surface` at 80% opacity with a `20px` backdrop-blur. 
*   **Signature Gradients:** Use a subtle linear gradient for primary CTAs: `primary` (#005dac) to `primary-container` (#1976d2). This provides a "soul" and professional polish that a flat hex code cannot achieve.

## 3. Typography: The Editorial Voice
We utilize **Inter** for its modern, neutral architecture, but we apply it with an editorial hierarchy to guide the eye.

*   **Display (Large/Medium):** Use for "Lost" or "Found" hero states. These should feel authoritative and calm.
*   **Headline & Title:** Used for item names. High contrast (`on-surface`) is mandatory.
*   **Body (Large):** Reserved for item descriptions. Ensure line-height is generous (1.5x) to maintain the "airy" aesthetic.
*   **Labels:** Use `label-md` in `secondary` (#526069) for metadata (e.g., "Found 2 days ago") to create clear visual sub-hierarchies.

## 4. Elevation & Depth
Elevation in this system is achieved through **Tonal Layering** rather than traditional heavy shadows.

*   **The Layering Principle:** Depth is "found," not forced. A `surface-container-lowest` card on a `surface-container` background creates a natural lift.
*   **Ambient Shadows:** If a floating action button (FAB) or modal requires a shadow, it must be:
    *   **Blur:** 24px - 40px.
    *   **Opacity:** 4% - 6%.
    *   **Color:** Use `surface-tint` (#005faf) instead of black to mimic natural light reflecting through the blue brand colors.
*   **The "Ghost Border" Fallback:** If accessibility requires a container boundary, use the `outline-variant` token at **15% opacity**. Never use 100% opaque borders.

## 5. Components

### Buttons
*   **Primary:** Gradient fill (`primary` to `primary-container`), white text, `8px` (DEFAULT) corner radius.
*   **Secondary:** `secondary-container` fill with `on-secondary-container` text. No border.
*   **Tertiary:** Ghost style. No background, `primary` text. Use for low-priority actions like "Cancel."

### The "Archive" Card
*   **Structure:** No dividers. Use `1.5rem` (xl) padding.
*   **Separation:** Vertical whitespace (using the `xl` spacing scale) is the only allowed separator between content blocks.
*   **Image Containers:** Items should be housed in containers with a `1rem` (lg) radius to feel soft and approachable.

### Input Fields
*   **Style:** Recessed. Use `surface-container-high` background. 
*   **Focus State:** A 2px "Ghost Border" using `surface-tint` and a subtle inner glow. 
*   **Errors:** Use `error` (#ba1a1a) text but a `error-container` (#ffdad6) soft background for the input box itself.

### Status Chips
*   **Lost:** `tertiary-container` background with `on-tertiary-container` text.
*   **Found:** `primary-fixed` background with `on-primary-fixed` text.
*   **Shape:** Always `full` (9999px) pill shape.

## 6. Do's and Don'ts

| Do | Don't |
| :--- | :--- |
| Use background color shifts to define areas. | Use 1px black or grey borders to separate content. |
| Use Inter's weight (Bold/Regular) to show hierarchy. | Use too many font sizes; stick to the defined scale. |
| Apply `8px-12px` rounding to all interactive elements. | Use sharp 90-degree corners. |
| Embrace whitespace as a functional design element. | Crowd the screen with information density. |
| Use ambient, blue-tinted shadows for floating items. | Use heavy, dark, or high-opacity "Drop Shadows." |
| Ensure a contrast ratio of at least 4.5:1 for text. | Use Light Blue text on a White background. |