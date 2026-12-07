# Article preview component

A responsive article card built with HTML, CSS, and vanilla JavaScript for the Frontend Mentor Article preview component challenge. It combines an image, article summary, author details, and an accessible share panel.

## Features

- A vertical card on small screens and a horizontal card on larger screens, with fluid widths and space around the card.
- A share button that reveals Facebook, Twitter, and Pinterest links for the current page.
- A bottom share bar on mobile and a positioned share bubble on desktop.
- Visible hover and keyboard focus states, an expanded-state announcement, and support for reduced motion.
- Closing the share panel with the button, an outside click, or Escape; Escape returns focus to the button.

## Screenshots

These screenshots show the implemented page, rather than the supplied design references.

![Implemented desktop article card with the share bubble open](./docs/screenshots/desktop-share.png)

<p>
  <img src="./docs/screenshots/mobile.png" alt="Implemented mobile article card with author details and the share panel closed" width="260" />
  <img src="./docs/screenshots/mobile-share.png" alt="Implemented mobile article card with its bottom share bar open" width="260" />
</p>

Captured at 1440 x 800 pixels on desktop and 375 x 667 pixels on mobile.

## Project links

- [Source repository](https://github.com/pettik/FrontendMentor--article-preview-component)
- [Article preview component challenge](https://www.frontendmentor.io/challenges/article-preview-component-dYBN_pYFT)

A verified live demo URL is not currently available. GitHub Pages is not enabled for this repository; use the local preview instructions below.

## Built with

- Semantic HTML: a main landmark, article, footer, native button, and machine-readable date.
- CSS Grid for page centering and Flexbox for the card, author row, and share links.
- Mobile-first CSS, fluid sizing with `min()` and `calc()`, relative units, and media queries at `48rem` and `58rem`.
- CSS custom properties for the color palette and shadows, plus `object-fit` for image cropping.
- Vanilla JavaScript DOM events, a single share-state function, and `URL` / `URLSearchParams` for share links.
- `aria-expanded`, `aria-controls`, the `hidden` attribute, `:focus-visible`, and `prefers-reduced-motion`.

Images and SVG icons are stored in `images/`. Manrope is loaded from Google Fonts, with a sans-serif fallback. No framework, package installation, or build step is required.

## Run locally

Clone the repository and serve its root with Python 3:

```sh
git clone https://github.com/pettik/FrontendMentor--article-preview-component.git
cd FrontendMentor--article-preview-component
python -m http.server 8000 --bind 127.0.0.1
```

Open [the local preview](http://127.0.0.1:8000) in a browser. Stop the server with Ctrl+C.

## Lessons and implementation decisions

### Fluid sizing instead of scaling

Scaling a fixed-width card made it wider than a narrow phone viewport. The mobile card now uses `width: min(calc(100% - 2rem), 20.4375rem)`, which keeps side gutters while limiting its maximum width. Content determines the card height, so longer text can expand naturally.

The desktop share bubble needs room beyond the card. It stays aligned to the right edge at intermediate widths and becomes centered over the button at wider widths. This avoids horizontal overflow near the layout breakpoint.

### One source of truth for sharing

The share interaction needs to update the visible panel, the button style, and the state exposed to assistive technology together. The `setShareOpen(isOpen)` function updates `hidden`, `.is-active`, and `aria-expanded` in one place.

Using `hidden` also removes closed-panel links from keyboard navigation; changing opacity alone would leave invisible links available. A native button supplies Enter and Space activation, while the Escape handler closes the panel and restores focus.

### Interactive states need visible feedback

A pointer cursor and a transition did not provide a visible hover state on their own. The share button now changes its background and icon color on hover, and keyboard users get a separate focus outline. Reduced-motion preferences disable the transitions.

## Validation

The implementation was checked in Chrome at 17 viewport sizes spanning 320 to 1920 pixels, including short windows and landscape layouts. Checks covered image loading, horizontal overflow, share-panel placement, state synchronization, toggling, outside clicks, and Escape focus restoration.

No test runner is currently checked into the repository. To review a change locally:

1. Check widths around 320, 375, 768, 928, and 1440 pixels, plus a short landscape window. Open the share panel and confirm that the page has no horizontal scrolling.
2. Use Tab to reach the share button. Open it with Enter or Space, then tab through the social links.
3. Press Escape and confirm that focus returns to the share button. Reopen the panel and test both an outside click and a second button click.
4. Check hover, visible keyboard focus, image loading, and the browser console.

## Next improvements

- Add repeatable browser regression checks for layout breakpoints and keyboard navigation.
- Check text enlargement, font fallbacks, and interaction behavior in additional browsers.
- Publish a live demo and add its URL after verifying the deployed page.

## Commit practice

Group a complete behavior into one commit, even when it touches HTML, CSS, and JavaScript. Keep unrelated documentation or formatting changes separate. Use an imperative subject that explains the result, for example:

- `Add fluid mobile and desktop article layouts`
- `Implement accessible share panel controls`
- `Document solution with desktop and mobile screenshots`

Review `git diff --stat`, `git diff --check`, and the staged diff before committing. Consolidate exploratory edits before publishing a branch so that each commit represents a reviewable milestone.

## Author

[Petr Bednarski](https://github.com/pettik)
