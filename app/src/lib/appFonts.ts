// Yerel WOFF2 font tanımları (next/font/local).
// Google Fonts'a build anında ağ isteği atılmasını ve Next 16 Turbopack'in
// "next/font/google queries have exactly one entry" build hatasını kalıcı olarak önler.
import localFont from 'next/font/local';

export const interRootFont = localFont({
  src: [
    { path: '../fonts/inter-latin-ext.woff2', weight: '400 700', style: 'normal' },
    { path: '../fonts/inter-latin.woff2', weight: '400 700', style: 'normal' },
  ],
  variable: '--font-inter',
  display: 'swap',
});

export const v1DisplayFont = localFont({
  src: [
    { path: '../fonts/onest-latin-ext.woff2', weight: '400 800', style: 'normal' },
    { path: '../fonts/onest-latin.woff2', weight: '400 800', style: 'normal' },
  ],
  variable: '--font-v1-display',
  display: 'swap',
});

export const v1BodyFont = localFont({
  src: [
    { path: '../fonts/inter-latin-ext.woff2', weight: '400 700', style: 'normal' },
    { path: '../fonts/inter-latin.woff2', weight: '400 700', style: 'normal' },
  ],
  variable: '--font-v1-body',
  display: 'swap',
});

export const v1MonoFont = localFont({
  src: [
    { path: '../fonts/jetbrains-mono-latin-ext.woff2', weight: '400 600', style: 'normal' },
    { path: '../fonts/jetbrains-mono-latin.woff2', weight: '400 600', style: 'normal' },
  ],
  variable: '--font-v1-mono',
  display: 'swap',
});

export const roboticDisplayFont = localFont({
  src: [
    { path: '../fonts/chakra-petch-500-latin-ext.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/chakra-petch-500-latin.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/chakra-petch-600-latin-ext.woff2', weight: '600', style: 'normal' },
    { path: '../fonts/chakra-petch-600-latin.woff2', weight: '600', style: 'normal' },
    { path: '../fonts/chakra-petch-700-latin-ext.woff2', weight: '700', style: 'normal' },
    { path: '../fonts/chakra-petch-700-latin.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-r-display',
  display: 'swap',
});

export const roboticBodyFont = localFont({
  src: [
    { path: '../fonts/inter-latin-ext.woff2', weight: '400 700', style: 'normal' },
    { path: '../fonts/inter-latin.woff2', weight: '400 700', style: 'normal' },
  ],
  variable: '--font-r-body',
  display: 'swap',
});

export const roboticMonoFont = localFont({
  src: [
    { path: '../fonts/jetbrains-mono-latin-ext.woff2', weight: '400 600', style: 'normal' },
    { path: '../fonts/jetbrains-mono-latin.woff2', weight: '400 600', style: 'normal' },
  ],
  variable: '--font-r-mono',
  display: 'swap',
});

export const balooDisplayFont = localFont({
  src: [
    { path: '../fonts/baloo2-latin-ext.woff2', weight: '600 800', style: 'normal' },
    { path: '../fonts/baloo2-latin.woff2', weight: '600 800', style: 'normal' },
  ],
  display: 'swap',
});

export const caveatPenFont = localFont({
  src: [
    { path: '../fonts/caveat-latin-ext.woff2', weight: '400 700', style: 'normal' },
    { path: '../fonts/caveat-latin.woff2', weight: '400 700', style: 'normal' },
  ],
  variable: '--font-yazili-pen',
  display: 'swap',
});
