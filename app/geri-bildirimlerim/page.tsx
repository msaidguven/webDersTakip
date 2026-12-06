import type { Metadata } from 'next';
import UserFeedbackClient from './UserFeedbackClient';

export const metadata: Metadata = {
  title: 'Geri Bildirimlerim | Ders Takip',
  description: 'Gönderdiğin görüş, öneri ve hata bildirimlerini ve ekip yanıtlarını takip et.',
};

export default function GeriBildirimlerimPage() {
  return <UserFeedbackClient />;
}
