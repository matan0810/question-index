// Applies the saved dark theme before the first paint, so a dark page never flashes white.
// A file of its own, not an inline script: the Content Security Policy allows no inline code.
try {
  if (localStorage.getItem('theme') === 'dark')
    document.documentElement.setAttribute('data-dark', '');
} catch {
  // Storage blocked: the light theme it is.
}
