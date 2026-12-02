'use client';

import useSWR from 'swr';
import { useAuth } from '../context/AuthContext';
import { fetchMyTopicContentProgressMap, type TopicContentProgress } from '../lib/topicContentProgress';

// Öğrencinin konu anlatımı okuma / bitirme haritası — /ilerlemem ve /ilerlemem/[ders] aynı SWR önbelleğini paylaşır.
export function useTopicContentProgress() {
  const { user, supabase } = useAuth();
  return useSWR<Record<number, TopicContentProgress>>(
    user ? ['topic-content-progress', user.id] : null,
    () => fetchMyTopicContentProgressMap(supabase, user!.id),
    { revalidateOnFocus: false, dedupingInterval: 30_000 }
  );
}
