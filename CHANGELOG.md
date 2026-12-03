# Changelog

All changes a user or the owner would notice are recorded here. The format follows
[Keep a Changelog](https://keepachangelog.com/), and versions follow
[Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- A link card for chats (WhatsApp, Telegram) and home-screen icons, from the brand's name,
  tagline and mark.
- The version in the footer now comes from the release itself.
- The site works offline once it has been opened, and the browser can install it as an app.
  Every course is included; about 1.5 MB is kept on the device.

### Changed

- The fonts are served from the site itself instead of Google Fonts: faster, and no request
  leaves the site.
- Tabs are announced as tabs to screen readers, and each page has a real main heading.
- Bars, rows, topic labels, chips and heat-map cells that open something are real buttons:
  they can be reached and pressed with the keyboard, and show where the focus is.
- Colours of the study labels, the reset button and the question-type chips follow the light
  and dark themes.
- On a phone the header is more compact and the exam-format banner starts folded, so the tabs
  are on the first screen. The banner can be folded on any screen.
- Only the Hebrew and Latin parts of the fonts are loaded: a smaller offline copy.

### Fixed

- Opening another course straight from the address bar no longer shows the previous course's
  progress and year range.

### Security

- A Content Security Policy: the page loads only its own files, and only KaTeX may write HTML,
  through a Trusted Types policy of its own.
- Everything saved on the device (progress, labels, the year range) is checked when read back;
  a corrupted value falls back to the default instead of breaking the page.

## [2.0.0] - 2026-08-21

The version that was live before the project adopted its working method. No changelog was
kept before it.
