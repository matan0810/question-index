// Applies the saved dark theme before the first paint, so a dark page never flashes white.
// A file of its own, not an inline script: the Content Security Policy allows no inline code.
try {
  // `theme` is the name up to release 1.9; the app moves it to the new name once it starts.
  const saved = localStorage.getItem('pastpaper:theme') ?? localStorage.getItem('theme');
  if (saved === 'dark') document.documentElement.setAttribute('data-dark', '');
} catch {
  // Storage blocked: the light theme it is.
}
