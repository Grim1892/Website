# Portfolio Rebuild Architecture README

## Overview

This README explains how the rebuilt portfolio site works as a system.

The project is split into three main layers:

- **HTML** for structure
- **CSS (ITCSS)** for styling and layout
- **JavaScript modules** for behavior and state

Instead of putting everything in one big file, each feature is separated into a focused file. That makes the project easier to read, debug, and expand.

---

## High-Level Architecture

The site works like this:

1. **`index.html`** defines the page structure and all the important elements.
2. **`css/main.css`** imports the CSS layers in order.
3. **`js/app.js`** starts the application.
4. `app.js` gathers DOM elements and passes them into feature modules.
5. Each JavaScript module controls one responsibility:
   - panels
   - audio
   - tilt
   - preferences
   - socials dock
   - status text glow
6. CSS responds to classes added by JavaScript, especially:
   - `.open`
   - `.active`
   - `.light-mode`
   - `.reduce-motion`
   - `.is-hidden`

So the overall pattern is:

```text
HTML structure
→ JS finds elements
→ JS adds/removes state classes
→ CSS reacts to those classes
→ UI updates on screen
```

---

## Folder Structure

```text
your-project/
├─ index.html
├─ assets/
│  ├─ background.mp4
│  └─ bensound-moonlightdrive.mp3
├─ images/
│  └─ cool cat.jpg
├─ css/
│  ├─ main.css
│  ├─ settings/
│  │  └─ tokens.css
│  ├─ generic/
│  │  └─ reset.css
│  ├─ elements/
│  │  └─ base.css
│  ├─ objects/
│  │  └─ layout.css
│  ├─ components/
│  │  ├─ intro.css
│  │  ├─ settings-dock.css
│  │  ├─ profile-card.css
│  │  ├─ panels.css
│  │  ├─ socials-dock.css
│  │  └─ music-bar.css
│  └─ utilities/
│     ├─ states.css
│     └─ responsive.css
└─ js/
   ├─ app.js
   └─ modules/
      ├─ dom.js
      ├─ storage.js
      ├─ panels.js
      ├─ visualizer.js
      ├─ audio.js
      ├─ preferences.js
      ├─ tilt.js
      ├─ socialsDock.js
      └─ statusGlow.js
```

---

# HTML: What the Structure Does

## `index.html`

This file provides the full page skeleton.

### Main sections

#### 1. Intro screen
```html
<div class="intro-screen" id="introScreen">...</div>
```

Purpose:
- blocks the site when it first loads
- acts like the cinematic “enter” moment
- starts music after user interaction

Why it matters:
- browsers often require a user gesture before audio can play
- the intro screen gives that first interaction

---

#### 2. Settings dock
```html
<div class="settings-dock">...</div>
```

Purpose:
- lets the user toggle reduced motion
- lets the user toggle light mode

Why it matters:
- JavaScript reads and updates these controls
- CSS reacts through body classes

---

#### 3. Background video + overlay
```html
<video class="bg-video">...</video>
<div class="video-overlay"></div>
```

Purpose:
- creates the cinematic background
- overlay darkens or softens the video so content stays readable

---

#### 4. Main layout
```html
<section class="layout" id="layout">...</section>
```

This is the central app shell.

Inside it are 3 cards:

- `.top-card`
- `.middle-card`
- `.bottom-card`

### Card responsibilities

#### Top card
Contains:
- name
- status text
- profile image
- tab navigation

Purpose:
- acts as the visual header
- stays visible while panels switch

#### Middle card
Contains:
- Home panel
- About panel
- Projects panel
- Contact panel

Purpose:
- holds the panel content
- opens and closes based on layout state

#### Bottom card
Contains:
- socials dock
- music player

Purpose:
- acts like the lower utility section of the site

---

#### 5. Audio element
```html
<audio id="bgMusic">...</audio>
```

Purpose:
- stores the track source
- controlled by JavaScript
- connected to the visualizer through Web Audio API

---

#### 6. Main JavaScript entry
```html
<script type="module" src="./js/app.js"></script>
```

Purpose:
- starts the app
- allows ES module imports

---

# CSS: How the ITCSS Layers Work

## `css/main.css`

This file does not contain styling directly.  
Its job is to import the layers in the correct order:

```css
@layer settings, generic, elements, objects, components, utilities;
```

That order matters because it controls which styles are more foundational and which are more specific.

---

## 1. Settings layer

### `css/settings/tokens.css`

Purpose:
- stores design tokens and theme variables

Examples:
- colors
- shadows
- spacing-like layout values
- open-state measurements

Important variables:
- `--bg-color`
- `--text-color`
- `--card-bg`
- `--home-seam`
- `--open-middle-top`
- `--open-middle-bottom`

How it communicates:
- all other CSS files use these variables
- light mode overrides these tokens by changing them on `body.light-mode`

This is the “source of truth” for theme values.

---

## 2. Generic layer

### `css/generic/reset.css`

Purpose:
- resets default browser spacing and box sizing

What it does:
- removes default margins and padding
- sets `box-sizing: border-box`

Why it matters:
- gives consistent layout behavior across browsers

---

## 3. Elements layer

### `css/elements/base.css`

Purpose:
- sets the base body styling and fixed background behavior

What it controls:
- body font
- body colors
- body overflow
- background video positioning
- overlay positioning

How it communicates:
- uses tokens from `tokens.css`
- gets modified indirectly by body classes like `.intro-active`

---

## 4. Objects layer

### `css/objects/layout.css`

Purpose:
- defines the big layout structure

This is one of the most important CSS files.

It controls:
- `.page`
- `.layout`
- `.card`
- `.top-card`
- `.middle-card`
- `.bottom-card`

It also defines the open state:

```css
.layout.open .top-card { ... }
.layout.open .middle-card { ... }
.layout.open .bottom-card { ... }
```

How it communicates:
- JavaScript adds/removes `.open` on `.layout`
- CSS changes card positions based on that class

This file is what makes the three-card motion work.

---

## 5. Components layer

Each component file styles one feature.

### `css/components/intro.css`
Styles:
- intro overlay
- intro signature animation
- intro lettering

Connected to:
- `.intro-screen`
- `.is-hidden`

---

### `css/components/settings-dock.css`
Styles:
- settings button
- settings panel
- switch UI

Connected to:
- `.settings-dock`
- checkbox inputs
- body mode classes

---

### `css/components/profile-card.css`
Styles:
- top card text/image section
- profile tabs
- glow character animation

Connected to:
- `.status`
- `.tab`
- `.profile-image`

---

### `css/components/panels.css`
Styles:
- panel visibility
- panel animations
- project items
- scrollbars

Connected to:
- `.panel.active`
- `.enter-from-right`
- `.enter-from-left`
- `.exit-to-left`
- `.exit-to-right`
- `.layout.open .panel`

This file works very closely with `panels.js`.

---

### `css/components/socials-dock.css`
Styles:
- dock items
- hover labels
- icon glow
- dock scaling visuals

Connected to:
- `--dock-scale`
- `.dock-item`

This file works closely with `socialsDock.js`.

---

### `css/components/music-bar.css`
Styles:
- music bar layout
- play button
- progress slider
- volume slider
- visualizer bars

Connected to:
- `.music-visualizer-bar`
- audio state changes

This file works closely with `audio.js` and `visualizer.js`.

---

## 6. Utilities layer

### `css/utilities/states.css`

Purpose:
- handles state-driven helper styles

Important states:
- `.intro-screen.is-hidden`
- `body.reduce-motion`
- `body.light-mode`

This file is where “state class changes” become visual behavior changes.

---

### `css/utilities/responsive.css`

Purpose:
- responsive adjustments for smaller screens

Controls:
- dock sizes
- card spacing
- image size
- music-bar layout
- different `--open-middle-top` and `--open-middle-bottom` values on smaller screens

This file works with the same HTML and layout, but adjusts it for device size.

---

# JavaScript: How the Modules Work Together

## `js/app.js`

This is the application entry point.

### What it does
1. waits for `DOMContentLoaded`
2. gathers all DOM references
3. creates the shared `isReducedMotion` function
4. initializes each feature module
5. starts the default state
6. wires up the intro flow

### Why it matters
It is the coordinator.  
It does not contain all the logic itself.  
It passes data and helper functions into the modules that need them.

---

## `js/modules/dom.js`

Purpose:
- collects all important DOM elements in one place

It returns an object containing:
- `body`
- `layout`
- `introScreen`
- `tabs`
- `panels`
- audio controls
- settings controls
- socials dock
- media elements

Why this matters:
- the other modules do not need to keep querying the DOM
- everyone shares the same DOM object

This is the “element map” for the app.

---

## `js/modules/storage.js`

Purpose:
- centralizes localStorage key names
- reads stored booleans safely

Contains:
- `STORAGE_KEYS`
- `readStoredBoolean()`

Why it matters:
- prevents hard-coded storage keys from being repeated everywhere
- preferences and volume storage stay consistent

---

## `js/modules/panels.js`

Purpose:
- controls the tab/panel system
- controls when the layout is open or closed

This is one of the most important logic modules.

### State it owns
- `currentPanelId`
- `isAnimating`

### Main responsibilities

#### `setActiveTab(panelId)`
Updates which tab button has `.active`.

#### `clearAnimationClasses(panel)`
Removes old animation classes before applying new ones.

#### `show(panelId)`
Immediately shows one panel and hides the others.
Also toggles `.open` on the layout based on whether the panel is `"home"` or not.

#### `transitionTo(nextPanelId)`
Animates between non-home panels.

#### `open(nextPanelId)`
Controls the full navigation behavior:
- ignore duplicate clicks
- go straight to `show()` for Home
- on first open from Home, activate target panel and open layout
- once already open, animate between panels

### How it communicates
- reads from `tabs` and `panels`
- adds/removes `.active`
- adds/removes `.open`
- depends on CSS animations in `panels.css` and layout states in `layout.css`

This is the module that makes the tabs behave like an app.

---

## `js/modules/visualizer.js`

Purpose:
- builds and animates the audio visualizer bars

### Responsibilities
- create visualizer bars
- update their heights/opacities
- stop/reset animation when needed

### How it communicates
- `audio.js` creates and controls it
- CSS styles the bars
- Web Audio data drives the animation

This module only handles the visualizer, not the music player itself.

---

## `js/modules/audio.js`

Purpose:
- controls music playback, sliders, time display, and audio analysis

This is another major feature module.

### State it owns
- saved volume
- audio context
- analyser node
- source node
- frequency data

### Main responsibilities

#### `formatTime(seconds)`
Converts raw seconds into `m:ss`.

#### `updateIcon()`
Switches play icon / pause icon.

#### `setupAnalyser()`
Creates:
- `AudioContext`
- media element source
- analyser node

This connects the `<audio>` element to the visualizer.

#### `tryPlay()`
Attempts to start audio and visualizer safely.

#### `syncMotionPreference()`
Stops the visualizer when reduced motion is enabled.

### Event wiring
- play/pause button
- progress slider input
- volume slider input
- audio metadata load
- audio time updates

### How it communicates
- depends on DOM refs from `dom.js`
- uses keys from `storage.js`
- controls `visualizer.js`
- responds to reduced motion through `isReducedMotion`

This module is the logic center for the music bar.

---

## `js/modules/preferences.js`

Purpose:
- controls theme and motion preferences

### State it owns
- `reduceMotionEnabled`
- `lightModeEnabled`

### Data sources
- localStorage
- system media queries
- current checkbox states

### Main responsibilities

#### `applyPreferences()`
Updates:
- body classes
- settings checkboxes
- background video playback
- visualizer behavior

### Event wiring
- reduce motion checkbox change
- light mode checkbox change
- `prefers-reduced-motion` changes
- `prefers-color-scheme` changes

### How it communicates
- toggles classes on `body`
- tells `audio` to sync motion state
- tells `panels` to re-show the current panel when motion changes
- tells `tilt` to reset

This module is the preference/state bridge between UI controls and the rest of the app.

---

## `js/modules/tilt.js`

Purpose:
- creates the 3D mouse-follow tilt effect on the home layout

### State it owns
- current rotate X/Y
- target rotate X/Y

### Main responsibilities
- detect mouse position
- convert cursor position to rotation targets
- animate toward the target smoothly
- settle back to zero when disabled

### Rule for when it is allowed
Tilt only runs when:
- reduced motion is off
- the current panel is Home

That logic comes from:

```js
getCurrentPanelId()
```

### How it communicates
- depends on `isReducedMotion`
- depends on panel state from `panels.js`
- directly writes `layout.style.transform`

This module is visually tied to the home screen only.

---

## `js/modules/socialsDock.js`

Purpose:
- powers the dock magnification effect

### Responsibilities
- listen to mouse movement inside the dock
- measure item distance from cursor
- set `--dock-scale` per item
- reset on mouse leave

### How it communicates
- JavaScript sets the CSS custom property `--dock-scale`
- CSS uses that value in the transform

This is a good example of JS and CSS sharing responsibility:
- JS calculates
- CSS renders

---

## `js/modules/statusGlow.js`

Purpose:
- turns the status text into animated character spans

### What it does
- reads the original status text
- clears the element
- wraps every character in a `<span>`
- sets staggered animation delays

### How it communicates
- CSS provides `.glow-char` styling and animation
- JS provides the per-character structure and timing

This is a small but useful enhancement module.

---

# Key App States

These are the most important state classes and values in the project.

## 1. Layout state
- `.layout`
- `.layout.open`

Controls:
- card positions
- middle panel visibility
- lower card position

Owned by:
- `panels.js`

---

## 2. Panel state
- `.panel.active`

Controls:
- which content panel is visible

Owned by:
- `panels.js`

---

## 3. Tab state
- `.tab.active`

Controls:
- which nav button looks selected

Owned by:
- `panels.js`

---

## 4. Intro state
- `.intro-screen`
- `.intro-screen.is-hidden`
- `body.intro-active`

Controls:
- whether the entry overlay is visible
- whether body scrolling is locked

Owned by:
- `app.js` intro logic
- `intro.css`
- `states.css`

---

## 5. Theme state
- `body.light-mode`

Controls:
- token overrides
- light-mode component variations

Owned by:
- `preferences.js`

---

## 6. Motion state
- `body.reduce-motion`

Controls:
- animations
- transitions
- visualizer visibility
- hover transforms

Owned by:
- `preferences.js`

---

# How Features Communicate

## Panels + Layout
- `panels.js` toggles `.open` on `.layout`
- `layout.css` moves the cards based on `.layout.open`

## Panels + Panel CSS
- `panels.js` toggles `.active` on `.panel`
- `panels.css` shows/hides the panel based on `.panel.active`

## Panels + Tabs
- `panels.js` toggles `.active` on tab buttons
- `profile-card.css` changes the tab appearance

## Preferences + Body
- `preferences.js` toggles:
  - `body.light-mode`
  - `body.reduce-motion`
- multiple CSS files react to those body classes

## Audio + Visualizer
- `audio.js` creates analyser data
- `visualizer.js` turns that into bar movement
- `music-bar.css` styles the bars

## Social dock + CSS custom property
- `socialsDock.js` sets `--dock-scale`
- `socials-dock.css` uses it for transform scaling

## Status text + CSS animation
- `statusGlow.js` creates `.glow-char` spans
- `profile-card.css` animates them

## Panels + Tilt
- `tilt.js` checks the current panel through `getCurrentPanelId()`
- tilt only runs on Home

---

# Load / Startup Flow

## What happens on page load

1. Browser loads `index.html`
2. `main.css` imports all CSS layers
3. Browser loads `app.js`
4. `DOMContentLoaded` fires
5. `app.js` runs:
   - `getDom()`
   - `initPanels()`
   - `initAudio()`
   - `initTilt()`
   - `initSocialsDock()`
   - `initStatusGlow()`
   - `initPreferences()`
6. `panels.show("home")` sets the default panel
7. intro logic is attached
8. user clicks the intro screen
9. audio tries to play
10. intro screen hides

---

# Example Interaction Flows

## Clicking About
1. user clicks About tab
2. `panels.js` receives `"about"`
3. if current panel is Home, it:
   - activates the About panel
   - updates active tab
   - adds `.open` to `.layout`
4. CSS moves the cards into the open layout

---

## Clicking Projects after About
1. `panels.js` compares current panel to next panel
2. decides animation direction using `indexMap`
3. current panel gets exit animation class
4. next panel gets enter animation class
5. on animation end:
   - old panel loses `.active`
   - next panel stays active
   - `currentPanelId` updates

---

## Toggling Reduce Motion
1. user clicks checkbox
2. `preferences.js` updates storage
3. `body.reduce-motion` toggles
4. CSS reduces/turns off animations
5. visualizer stops
6. tilt resets

---

## Playing Music
1. user clicks play
2. `audio.js` creates or resumes AudioContext
3. audio starts
4. icon changes to pause
5. analyser feeds frequency data
6. `visualizer.js` animates bars

---

# Why This Structure Is Better Than One Big File

## Easier debugging
If a feature breaks, you know where to look:
- panel bug → `panels.js` or `panels.css`
- audio bug → `audio.js`
- dock hover bug → `socialsDock.js`
- layout bug → `layout.css`

## Easier scaling
New features can be added as:
- one new component CSS file
- one new JS module
- a small `app.js` integration point

## Easier learning
You can understand the site feature by feature instead of dealing with one giant file that does everything.

---

# Mental Model for the Whole Site

A simple way to think about it:

## HTML
Defines the pieces.

## CSS
Defines how the pieces look in normal and changed states.

## JavaScript
Changes the state.

That means the site is mostly a **state-driven UI**:

- JS changes classes and inline values
- CSS reacts to those changes
- HTML provides the targets those changes apply to

---

# Summary

This site is built as a coordinated system:

- **`index.html`** defines the structure
- **ITCSS CSS files** define base styles, layout, components, and state reactions
- **modular JS files** each control one feature
- **`app.js`** ties everything together

The most important communication pattern is:

```text
app.js initializes modules
→ modules read shared DOM
→ modules change state/classes
→ CSS reacts to those classes
→ UI updates
```

That separation is what makes the rebuild cleaner, easier to debug, and more professional than keeping everything in one monolithic HTML/CSS/JS setup.
