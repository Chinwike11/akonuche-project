// Bootstrap and Tailwind share the page, so we stop them clashing:
//  - prefix 'tw-'   : every Tailwind class starts with tw- (e.g. tw-flex), so it never collides with Bootstrap's .container, .collapse, .shadow ...
//  - preflight off  : Bootstrap already resets browser defaults, so Tailwind must not do it twice.
//  - darkMode       : Tailwind's dark: styles follow Bootstrap's <html data-bs-theme="dark"> switch.
export default {
  prefix: 'tw-',
  corePlugins: { preflight: false },
  darkMode: ['selector', '[data-bs-theme="dark"]'],
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {} },
}
