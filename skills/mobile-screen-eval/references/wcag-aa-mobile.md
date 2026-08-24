# Accessibility Checklist — WCAG 2.1 AA + Mobile Platform

Two sections: WCAG 2.1 AA (universal standard) and Mobile Platform Accessibility (iOS HIG + Material Design). Run both on every screen.

---

# Part 1 — WCAG 2.1 AA

## Why WCAG 2.1 AA

WCAG 2.1 is the international accessibility standard published by the W3C. Version 2.1 (2018) added mobile-specific criteria not present in 2.0. Level AA is the working standard — the floor for legal compliance in most jurisdictions and the target for professional mobile development.

Organised under four principles: Perceivable, Operable, Understandable, Robust.

---

## 1. Perceivable

### 1.1 Text alternatives
- Every non-text element that conveys meaning has an accessible label (contentDescription on Android, accessibilityLabel on iOS)
- Decorative images are marked as decorative so screen readers skip them
- Icons acting as buttons have a label matching their function

### 1.3 Adaptable
- Screen reader reading order matches visual reading order
- Form fields are programmatically associated with their labels
- Headings are declared as headings — not just styled text
- Content works in both portrait and landscape unless a specific orientation is essential

### 1.4 Distinguishable

**Colour contrast — text:**
- Body text: minimum 4.5:1 contrast ratio against background
- Large text (18pt regular or 14pt bold and above): minimum 3:1
- Text over images: contrast must hold at every point the text overlaps the image

**Colour contrast — non-text:**
- UI component borders, icons, and graphical elements: minimum 3:1 against adjacent colours
- Focus indicators: minimum 3:1

**Colour not the only signal:**
- Any information conveyed by colour must also be conveyed by text, icon, or pattern
- Error states, status indicators, required fields — none can rely on colour alone

**Resizing:**
- Text remains readable and functional at 200% zoom
- Content reflows at narrow widths without horizontal scrolling

---

## 2. Operable

### 2.2 Enough time
- Time limits can be extended, turned off, or the user is warned before expiry with time to extend
- Auto-advancing carousels or banners can be paused

### 2.4 Navigable
- Every screen has a clear, descriptive title
- Focus order follows a logical sequence
- Focus indicator is visible — not hidden by `outline: none` without a replacement
- Link and button purpose is clear from label alone, not just from surrounding context

### 2.5 Input modalities
- **Tap target size: minimum 44×44 dp/pt** (WCAG 2.5.5). This is a hard floor — not a target.
- Gesture-only interactions have a non-gesture alternative (e.g. swipe-to-delete also has a tap-delete option)
- Destructive actions require confirmation or are reversible
- Visible label text matches or is included in the accessible name (no "Click here" labels)

---

## 3. Understandable

### 3.1 Readable
- The language of the screen is declared programmatically
- Abbreviations are expanded or explained on first use
- Reading level is appropriate for the intended audience

### 3.2 Predictable
- Focus moving to an element doesn't cause unexpected context change
- Selecting from a dropdown or toggle doesn't auto-submit without warning
- Navigation and labelling is consistent across screens
- Components that do the same thing look and behave the same way everywhere

### 3.3 Input assistance
- Errors are identified in text — not only by colour or icon
- Labels or instructions are provided before input is required
- When possible, suggest a correction (e.g. "Phone number must be 10 digits")
- Reversible, checkable, or confirmable for legal or financial operations

---

## 4. Robust

### 4.1 Compatible
- Standard platform controls used where possible
- Custom components declare their role, name, and state to assistive technology
- Status messages (toasts, snackbars) are announced by screen readers without requiring focus

---

# Part 2 — Mobile Platform Accessibility

Even a screen that passes WCAG can still fail real users on mobile. These platform-specific checks go beyond the standard.

---

## Touch and tap targets

**iOS HIG:** minimum 44×44 pt hit area
**Material Design:** minimum 48×48 dp hit area

Both platforms agree: the visible element can be smaller than the hit area. Use padding or invisible touch areas to meet the minimum without changing the visual design.

Spacing between adjacent tap targets: minimum 8dp to prevent mis-taps.

High-risk placements for small targets:
- Icon-only buttons in toolbars
- Checkbox and radio controls
- Inline text links
- Close / dismiss buttons on modals

---

## Text and typography

- Respect the user's system font-size setting (Dynamic Type on iOS, Font Scale on Android)
- Minimum body text: 16sp on Android, 17pt on iOS
- Line height at least 1.4× font size for body copy
- No text clipping, truncation, or layout breakage at 200% system font scale
- Test at the largest accessibility text size, not just the default

---

## Screen reader — VoiceOver (iOS) and TalkBack (Android)

- Every interactive element has an accessible label
- Custom components declare their role: button, toggle, slider, tab
- Decorative elements are hidden from screen readers
- Reading order matches the visual order
- State changes are announced: loading, complete, error, selected, expanded
- Grouped content is grouped accessibly — a card should be announced as one unit, not element by element
- After a modal or sheet opens, focus moves to it; after it closes, focus returns to the trigger

---

## Motion and animation

- Respect `prefers-reduced-motion` (iOS) / Animate setting (Android)
- Essential information is never conveyed only through animation
- No content flashes more than 3 times per second (seizure risk)
- Auto-playing animations can be paused

---

## Colour and theming

- The screen works correctly in both light and dark mode if the app supports both
- System high-contrast mode is respected where applicable
- No information is communicated by colour alone — already covered by WCAG 1.4.1 but worth explicit testing on-device

---

## Input and keyboard

- Correct input type for every field: numeric keyboard for phone numbers and OTPs, email keyboard for email addresses, URL keyboard for web addresses
- Autofill attributes set correctly: username, password, one-time-code, phone, email
- Forms can be submitted via the keyboard return key where sensible
- Error states preserve valid input — don't clear the field on error

---

## Haptics and audio

- Critical actions have haptic confirmation (UIImpactFeedbackGenerator on iOS, HapticFeedback on Android)
- Any audio cue that carries information has a visual equivalent for deaf/hard-of-hearing users

---

## Offline and degraded states

- Offline state is communicated explicitly — never silently fails
- Cached or stale content is marked as such
- Actions queue and sync when connectivity returns, rather than silently dropping

---

## Platform conventions

**iOS:**
- Left-edge swipe-back gesture works throughout the app
- System share sheet used for sharing actions
- Tab bar uses native iOS patterns — no custom replacements that lose a11y semantics

**Android:**
- Hardware and gesture back button works predictably throughout the app
- Snackbars used for transient feedback, not blocking modals
- FAB placement follows Material spec

---

# Common failure patterns — check these first

These are the most frequent mobile accessibility failures in production:

1. Tap targets below 44dp — especially icon-only buttons and inline controls
2. Gray text on white background below 4.5:1 contrast — the single most common WCAG failure
3. Icons without accessible labels — especially toolbar icons and FABs
4. Form fields with placeholder text as the only label — placeholder disappears on focus
5. Toast and snackbar messages not announced by screen reader
6. Custom controls that don't announce their state — toggles read as "button" instead of "switch, on"
7. Colour-only status indicators — red/green without accompanying text or icon
8. Modals that trap focus and don't restore it on dismiss
9. Focus indicator removed for aesthetic reasons with nothing replacing it
10. No handling of the largest accessibility text size — layouts break or text clips
