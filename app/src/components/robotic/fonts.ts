// "Robotik kontrol paneli" teması yazı tipleri (2026-10-19). Kökte roboticFontVars sınıfını ver;
// robotic.module.css bu değişkenleri (--font-r-display/body/mono) kullanır.
import {
  roboticDisplayFont as display,
  roboticBodyFont as body,
  roboticMonoFont as mono,
} from '@/app/src/lib/appFonts';

export const roboticFontVars = `${display.variable} ${body.variable} ${mono.variable}`;
