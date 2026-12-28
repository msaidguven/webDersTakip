import type { Metadata } from 'next';
import SimulasyonlarClient from './SimulasyonlarClient';

export const revalidate = false;

export const metadata: Metadata = {
  title: 'Etkileşimli Simülasyonlar | Ders Takip',
  description: 'Derslere ve sınıf seviyelerine özel etkileşimli eğitim simülasyonları ve uygulamalı araçlar.',
};

export default function SimulasyonlarPage() {
  return <SimulasyonlarClient />;
}
