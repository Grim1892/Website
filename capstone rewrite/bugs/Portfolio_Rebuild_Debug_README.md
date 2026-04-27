# Portfolio Rebuild Debug README

## Overview

This project started as a single HTML file, a single CSS file, and a single JavaScript file. During the rebuild, the codebase was split into:

- ITCSS-based CSS architecture
- modular JavaScript files
- a much more beautiful HTML structure

While rebuilding it, several bugs came up. This README tracks the main problems, what caused them, and how they were fixed.

I did not log all of the bugs i ran into but i just logged the most notable ones here so I can reflect on them later on and go back if i run into
the same issue again

---

## Main Bugs I Hit

### 1. CSS file structure was wrong

#### Problem
The layout looked broken, collapsed, or extremely narrow. There is a attached photo of what i mean in the bugs folder

#### Cause
`main.css` was accidentally placed inside the `css/settings/` folder instead of the root `css/` folder. That broke the `@import` paths.

#### Wrong
```text
css/
  settings/
    main.css
```

#### Correct
```text
css/
  main.css
  settings/
    tokens.css
```

#### Fix
Move `main.css` into the root `css/` folder and create `tokens.css` inside `css/settings/`.

---

### 2. `@import` chain was failing

#### Problem
The HTML loaded, but the layout styles were not fully applying.

#### Cause
The CSS imports inside `main.css` depended on the file being in the correct folder.

#### Correct `main.css`
```css
@layer settings, generic, elements, objects, components, utilities;

@import url("./settings/tokens.css") layer(settings);
@import url("./generic/reset.css") layer(generic);
@import url("./elements/base.css") layer(elements);
@import url("./objects/layout.css") layer(objects);
@import url("./components/intro.css") layer(components);
@import url("./components/settings-dock.css") layer(components);
@import url("./components/profile-card.css") layer(components);
@import url("./components/panels.css") layer(components);
@import url("./components/socials-dock.css") layer(components);
@import url("./components/music-bar.css") layer(components);
@import url("./utilities/states.css") layer(utilities);
@import url("./utilities/responsive.css") layer(utilities);
```

#### Fix
Make sure `main.css` lives in `css/` and all import paths are relative to that file.

---

### 3. Core layout width looked collapsed

#### Problem
The cards stacked into a skinny vertical strip.

#### Cause
The layout depended on:
- `.layout`
- `.card`
- `width: 100%`
- correct `transform`
- correct `left: 50%`

If any of those were missing or mistyped, the cards collapsed.

#### Fix
The most important rules were restored in `layout.css`:

```css
.layout {
  position: relative;
  width: min(920px, calc(100vw - 4rem));
  height: calc(100vh - 2rem);
  max-height: 900px;
  margin: 0 auto;
  perspective: 1200px;
  transform-style: preserve-3d;
}

.card {
  position: absolute;
  left: 50%;
  width: 100%;
}
```

---

### 4. `classList` typos in JavaScript

#### Problem
Panels and tab states were failing completely.

#### Cause
Several lines used:

```js
clasList
```

instead of:

```js
classList
```

#### Fix
Every occurrence of `clasList` had to be corrected to `classList`.

This was one of the biggest JS breakpoints.

---

### 5. Inconsistent variable names in `panels.js`

#### Problem
Panel switching logic failed or threw reference errors.

#### Cause
Different versions of the same variable were used:

- `CurrentPanelId`
- `currentPanelId`

JavaScript treated them as different variables.

#### Fix
Standardized everything to:

```js
currentPanelId
```

---

### 6. Reduced motion function name mismatch

#### Problem
Errors like:

```text
isReducedMotion is not a function
ReducedMotion is not defined
```

#### Cause
There were multiple misspellings:

- `isReducedeMotion`
- `ReducedeMotion`
- `ReducedMotion`

But the real function name was supposed to be:

```js
isReducedMotion
```

#### Fix
Use the exact same name everywhere.

#### Correct `app.js`
```js
const isReducedMotion = () => false;
const panels = initPanels(dom, { isReducedMotion });
```

#### Correct `panels.js`
```js
export function initPanels(dom, { isReducedMotion }) {
```

#### Correct function call
```js
if (isReducedMotion()) {
```

---

### 7. Wrong panel activation logic

#### Problem
After opening About, everything seemed stuck inside About and the other panels behaved wrong.

#### Cause
This line was accidentally written as:

```js
panel.classList.toggle("active", panelId === panelId);
```

That condition is always true.

#### Fix
It had to compare the panel's own id:

```js
panel.classList.toggle("active", panel.id === panelId);
```

This was a major logic fix.

---

### 8. Wrong class toggled in `show()`

#### Problem
The panel system behaved strangely and panel visibility was incorrect.

#### Cause
The code used:

```js
panel.classList.toggle("open", panelId !== "home");
```

But panels should not get the `open` class.

#### Fix
Panels should toggle `active`, while the layout toggles `open`.

#### Correct
```js
panel.classList.toggle("active", panel.id === panelId);
layout.classList.toggle("open", panelId !== "home");
```

---

### 9. Broken `currentPanel` lookup

#### Problem
Transition logic was breaking in `transitionTo()`.

#### Cause
A line was effectively trying to use the current panel id variable incorrectly.

#### Wrong pattern
```js
const CurrentPanelId = document.getElementById(CurrentPanelId);
```

#### Fix
Use a separate variable for the actual element:

```js
const currentPanel = document.getElementById(currentPanelId);
```

---

### 10. Typo in animation class name

#### Problem
Exit animations were not behaving correctly.

#### Cause
A typo existed in the class name:

```js
exit-to-rigt
```

#### Fix
Corrected to:

```js
exit-to-right
```

---

### 11. Missing dot in CSS selector

#### Problem
Open-state panel padding rule never applied.

#### Cause
This selector was written as:

```css
layout.open .panel
```

That targets an HTML element named `layout`, which does not exist.

#### Fix
It had to be:

```css
.layout.open .panel
```

---

### 12. Invalid CSS transition value

#### Problem
Some transitions were inconsistent or ignored.

#### Cause
This line was missing the time unit:

```css
border-radius 0.7 cubic-bezier(...)
```

#### Fix
Add the `s`:

```css
border-radius 0.7s cubic-bezier(...)
```

---

### 13. Incorrect `panel-out-left` keyframes

#### Problem
Panel exit animation looked wrong.

#### Cause
The animation started with the panel already shifted left.

#### Wrong
```css
from {
  transform: translateX(-56px);
}
```

#### Fix
Start from normal position:

```css
from {
  transform: translateX(0);
}
```

Then animate out to the left.

---

### 14. Middle card overlapped the tab navigation

#### Problem
After clicking About, the layout opened, but the tab row became hard or impossible to click.

#### Cause
The `.middle-card` was opening too high and covering the top-card nav region.

#### Fix
The open positioning had to be controlled carefully with:

```css
--open-middle-top
--open-middle-bottom
```

and the open-state CSS:

```css
.layout.open .middle-card {
  top: var(--open-middle-top);
  bottom: var(--open-middle-bottom);
  z-index: 3;
}
```

The top card stayed above it with:

```css
.top-card {
  z-index: 4;
}
```

---

### 15. Wrong or missing `perspective`

#### Problem
The layout lost some of its intended 3D feel and transform behavior.

#### Cause
`perspective` had been removed from `.layout`.

#### Fix
Put it back:

```css
.layout {
  perspective: 1200px;
  transform-style: preserve-3d;
}
```

---

## Debugging Tactics That Helped

### 1. Temporary outlines
To see overlap and card boundaries:

```css
.layout {
  outline: 3px solid red;
}

.card {
  outline: 2px solid lime;
}
```

---

### 2. Temporary hard-coded top values
To test whether `.middle-card` was overlapping the top card:

```css
.layout.open .middle-card {
  top: 300px;
}
```

If the tabs became clickable, the problem was confirmed.

---

### 3. DevTools class checks
After clicking a tab, check whether:

```html
<section class="layout open" id="layout">
```

appears.

Also verify that only one panel has `.active` at a time.

---

### 4. Temporary inline CSS test
When import paths seemed broken, all core layout CSS was temporarily pasted into one file to confirm that the structure itself worked.

---

## Final Lessons

### Keep naming consistent
Small typos in JavaScript names break everything fast:
- `currentPanelId`
- `isReducedMotion`
- `classList`

### Separate responsibilities
- `layout` gets `open`
- `panel` gets `active`
- tabs only track active panel state

### CSS architecture matters
Putting files in the wrong folder can break the whole project, even when the code itself is correct.

### Test feature by feature
The rebuild worked best when built in layers:
1. layout
2. tabs
3. socials
4. music
5. intro
6. settings
7. tilt and responsive polish

---

## Final Result

After the fixes:
- file structure was corrected
- CSS imports worked
- layout sizing worked
- panel switching worked
- active/open states were separated correctly
- animations behaved properly
- overlap issues were identified and adjusted

This made the modular rebuild stable and much easier to maintain than the original single-file setup.
