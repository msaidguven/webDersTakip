'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { mutate } from 'swr';
import { useAuth } from '@/app/src/context/AuthContext';
import { MAX_TEACHER_LESSONS } from './TeacherLessonsEditor';
import type { GradeOption } from '@/app/ders/Mufredatoverviewclient';

export type TeacherLessonMeta = {
  id: number;
  name: string;
  slug: string | null;
  icon: string | null;
  order_no: number | null;
};

export type TeacherLessonItem = TeacherLessonMeta & {
  href: string;
  active: boolean;
  inCurrentGrade: boolean;
};

export type TeacherGradeItem = GradeOption & {
  href: string;
  active: boolean;
  hasCurrentLesson: boolean;
};

type TeacherLessonRow = {
  lesson_id: number;
  grade_ids: number[] | null;
};

type LessonGradeLinkRow = {
  lesson_id: number;
  grade_id: number;
};

type SaveMap = Record<number, number[] | null>;

function sortUniqueIds(ids: number[]): number[] {
  return [...new Set(ids)].sort((a, b) => a - b);
}

export function useTeacherLessonsManager({
  enabled,
  currentGradeId,
  currentGradeSlug,
  currentLessonId,
  currentLessonSlug,
  allGrades,
}: {
  enabled: boolean;
  currentGradeId: string;
  currentGradeSlug: string | null;
  currentLessonId: string;
  currentLessonSlug: string | null;
  allGrades: GradeOption[];
}) {
  const { user, supabase } = useAuth();
  const userId = user?.id ?? null;

  const currentGradeNum = Number(currentGradeId);
  const currentLessonNum = Number(currentLessonId);

  const [loadedForUserId, setLoadedForUserId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedMap, setSelectedMap] = useState<SaveMap>({});
  const [allLessons, setAllLessons] = useState<TeacherLessonMeta[]>([]);
  const [gradesByLesson, setGradesByLesson] = useState<Record<number, number[]>>({});

  const loading = enabled && Boolean(userId) && loadedForUserId !== userId;

  useEffect(() => {
    if (!enabled || !userId) return;
    let cancelled = false;

    Promise.all([
      supabase.from('teacher_lessons').select('lesson_id, grade_ids').eq('teacher_id', userId),
      supabase.from('lessons').select('id, name, slug, icon, order_no').eq('is_active', true).order('order_no', { ascending: true }),
      supabase.from('lesson_grades').select('lesson_id, grade_id').eq('is_active', true),
    ])
      .then(([mineRes, lessonsRes, lgRes]) => {
        if (cancelled) return;

        const activeGradeIds = new Set(allGrades.map((g) => g.id));
        const gradeOrder = new Map(allGrades.map((g, idx) => [g.id, idx]));

        const mapByLesson = new Map<number, Set<number>>();
        for (const row of (lgRes.data as LessonGradeLinkRow[] | null) ?? []) {
          const lid = Number(row.lesson_id);
          const gid = Number(row.grade_id);
          if (activeGradeIds.size > 0 && !activeGradeIds.has(gid)) continue;
          let set = mapByLesson.get(lid);
          if (!set) {
            set = new Set<number>();
            mapByLesson.set(lid, set);
          }
          set.add(gid);
        }
        const nextGradesByLesson: Record<number, number[]> = {};
        for (const [lid, set] of mapByLesson.entries()) {
          nextGradesByLesson[lid] = [...set].sort(
            (a, b) => (gradeOrder.get(a) ?? a) - (gradeOrder.get(b) ?? b)
          );
        }

        const nextSelected: SaveMap = {};
        for (const row of (mineRes.data as TeacherLessonRow[] | null) ?? []) {
          const lid = Number(row.lesson_id);
          if (Array.isArray(row.grade_ids) && row.grade_ids.length > 0) {
            const valid = sortUniqueIds(
              row.grade_ids.map(Number).filter((gid) => activeGradeIds.size === 0 || activeGradeIds.has(gid))
            );
            nextSelected[lid] = valid.length > 0 ? valid : null;
          } else {
            nextSelected[lid] = null;
          }
        }

        const lessonsList = ((lessonsRes.data as TeacherLessonMeta[] | null) ?? []).map((l) => ({
          id: Number(l.id),
          name: l.name,
          slug: l.slug,
          icon: l.icon,
          order_no: l.order_no,
        }));

        setGradesByLesson(nextGradesByLesson);
        setAllLessons(lessonsList);
        setSelectedMap(nextSelected);
        setError(null);
      })
      .catch(() => {
        if (!cancelled) setError('Ders ve sınıf bilgileri yüklenemedi.');
      })
      .finally(() => {
        if (!cancelled) setLoadedForUserId(userId);
      });

    return () => {
      cancelled = true;
    };
  }, [enabled, userId, supabase, allGrades]);

  const gradeById = useMemo(() => new Map(allGrades.map((g) => [g.id, g])), [allGrades]);
  const lessonById = useMemo(() => new Map(allLessons.map((l) => [l.id, l])), [allLessons]);

  const persistMap = useCallback(
    async (nextMap: SaveMap): Promise<boolean> => {
      const prevMap = selectedMap;
      const lessonIds = Object.keys(nextMap).map(Number);
      if (lessonIds.length === 0) {
        setError('En az bir dersiniz kalmalı.');
        return false;
      }
      if (lessonIds.length > MAX_TEACHER_LESSONS) {
        setError(`En fazla ${MAX_TEACHER_LESSONS} ders seçebilirsiniz.`);
        return false;
      }

      const lessonGrades: Record<string, number[]> = {};
      for (const lid of lessonIds) {
        const gIds = nextMap[lid];
        if (Array.isArray(gIds) && gIds.length > 0) {
          lessonGrades[String(lid)] = gIds;
        }
      }

      setError(null);
      setSaving(true);
      setSelectedMap(nextMap);

      try {
        const res = await fetch('/api/profile/update', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ lessonIds, lessonGrades }),
        });
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        if (!res.ok) {
          throw new Error(data.error || 'Kaydedilemedi');
        }
        // Sol paneldeki (TeacherSidebarRail) ders sayacını güncelle.
        void mutate('teacher-home-summary');
        return true;
      } catch (err) {
        setSelectedMap(prevMap);
        setError(err instanceof Error ? err.message : 'Kaydedilemedi');
        return false;
      } finally {
        setSaving(false);
      }
    },
    [selectedMap]
  );

  const isCurrentLessonSelected = Object.prototype.hasOwnProperty.call(selectedMap, currentLessonNum);

  const teacherLessons = useMemo<TeacherLessonItem[]>(() => {
    const ids = Object.keys(selectedMap).map(Number);
    const items: TeacherLessonItem[] = [];
    for (const lid of ids) {
      const meta = lessonById.get(lid);
      if (!meta || !meta.slug) continue;
      const availableGrades = gradesByLesson[lid] ?? [];
      const restrictedGrades = selectedMap[lid];
      const allowedGrades = restrictedGrades
        ? availableGrades.filter((gid) => restrictedGrades.includes(gid))
        : availableGrades;
      const inCurrentGrade = allowedGrades.includes(currentGradeNum) || availableGrades.includes(currentGradeNum);
      const targetGradeId =
        inCurrentGrade && currentGradeSlug
          ? currentGradeNum
          : allowedGrades[0] ?? availableGrades[0] ?? currentGradeNum;
      const targetGrade = gradeById.get(targetGradeId);
      const targetGradeSlug = targetGrade?.slug ?? currentGradeSlug;
      if (!targetGradeSlug) continue;

      items.push({
        ...meta,
        href: `/${targetGradeSlug}/${meta.slug}`,
        active: meta.slug === currentLessonSlug && inCurrentGrade,
        inCurrentGrade,
      });
    }
    items.sort((a, b) => (a.order_no ?? 999) - (b.order_no ?? 999) || a.name.localeCompare(b.name, 'tr'));
    return items;
  }, [selectedMap, lessonById, gradesByLesson, currentGradeNum, currentGradeSlug, currentLessonSlug, gradeById]);

  const addableLessons = useMemo<TeacherLessonMeta[]>(() => {
    return allLessons
      .filter((l) => l.slug && !Object.prototype.hasOwnProperty.call(selectedMap, l.id))
      .sort((a, b) => {
        // Önce açık sınıfta bulunan dersler üstte gelsin.
        const aInGrade = (gradesByLesson[a.id] ?? []).includes(currentGradeNum) ? 0 : 1;
        const bInGrade = (gradesByLesson[b.id] ?? []).includes(currentGradeNum) ? 0 : 1;
        if (aInGrade !== bInGrade) return aInGrade - bInGrade;
        return (a.order_no ?? 999) - (b.order_no ?? 999) || a.name.localeCompare(b.name, 'tr');
      });
  }, [allLessons, selectedMap, gradesByLesson, currentGradeNum]);

  const currentLessonAvailableGrades = useMemo<number[]>(() => {
    const listed = gradesByLesson[currentLessonNum] ?? [];
    if (listed.length > 0) return listed;
    return allGrades.map((g) => g.id);
  }, [gradesByLesson, currentLessonNum, allGrades]);

  const teacherGrades = useMemo<TeacherGradeItem[]>(() => {
    let gradeIdsToShow: number[];
    if (isCurrentLessonSelected) {
      const restricted = selectedMap[currentLessonNum];
      gradeIdsToShow =
        restricted && restricted.length > 0
          ? restricted.filter((gid) => gradeById.has(gid))
          : currentLessonAvailableGrades.filter((gid) => gradeById.has(gid));
    } else {
      // Öğretmen bu dersi henüz listesine eklemediyse, diğer derslerinde seçili olduğu sınıfları göster.
      const union = new Set<number>();
      for (const [lidStr, gIds] of Object.entries(selectedMap)) {
        const lid = Number(lidStr);
        if (gIds && gIds.length > 0) {
          for (const gid of gIds) {
            if (gradeById.has(gid)) union.add(gid);
          }
        } else {
          for (const gid of gradesByLesson[lid] ?? []) {
            if (gradeById.has(gid)) union.add(gid);
          }
        }
      }
      gradeIdsToShow = [...union];
    }

    const orderMap = new Map(allGrades.map((g, idx) => [g.id, idx]));
    const sortedIds = sortUniqueIds(gradeIdsToShow).sort(
      (a, b) => (orderMap.get(a) ?? a) - (orderMap.get(b) ?? b)
    );

    const out: TeacherGradeItem[] = [];
    for (const gid of sortedIds) {
      const g = gradeById.get(gid);
      if (!g || !g.slug) continue;
      const hasCurrentLesson = (gradesByLesson[currentLessonNum] ?? []).includes(gid);
      const targetLessonSlug = g.lessonSlug ?? currentLessonSlug;
      out.push({
        ...g,
        href: targetLessonSlug ? `/${g.slug}/${targetLessonSlug}` : `/${g.slug}`,
        active: g.slug === currentGradeSlug,
        hasCurrentLesson,
      });
    }
    return out;
  }, [
    isCurrentLessonSelected,
    selectedMap,
    currentLessonNum,
    currentLessonAvailableGrades,
    allGrades,
    gradeById,
    gradesByLesson,
    currentLessonSlug,
    currentGradeSlug,
  ]);

  const addableGrades = useMemo<GradeOption[]>(() => {
    const existing = new Set(teacherGrades.map((g) => g.id));
    if (isCurrentLessonSelected) {
      const available = new Set(currentLessonAvailableGrades);
      return allGrades.filter((g) => g.slug && available.has(g.id) && !existing.has(g.id));
    }
    const available = new Set(currentLessonAvailableGrades);
    return allGrades.filter((g) => g.slug && available.has(g.id));
  }, [teacherGrades, isCurrentLessonSelected, currentLessonAvailableGrades, allGrades]);

  const addLesson = useCallback(
    async (lessonId: number) => {
      if (Object.prototype.hasOwnProperty.call(selectedMap, lessonId)) return true;
      const nextMap: SaveMap = { ...selectedMap, [lessonId]: null };
      return persistMap(nextMap);
    },
    [selectedMap, persistMap]
  );

  const removeLesson = useCallback(
    async (lessonId: number) => {
      if (!Object.prototype.hasOwnProperty.call(selectedMap, lessonId)) return true;
      const nextMap: SaveMap = { ...selectedMap };
      delete nextMap[lessonId];
      return persistMap(nextMap);
    },
    [selectedMap, persistMap]
  );

  const addGrade = useCallback(
    async (gradeId: number) => {
      if (!Number.isFinite(currentLessonNum)) return false;
      const nextMap: SaveMap = { ...selectedMap };
      if (!Object.prototype.hasOwnProperty.call(nextMap, currentLessonNum)) {
        nextMap[currentLessonNum] = [gradeId];
        return persistMap(nextMap);
      }
      const existing = nextMap[currentLessonNum];
      if (!existing || existing.length === 0) {
        // Zaten "Tüm sınıflar" seçili.
        return true;
      }
      const merged = sortUniqueIds([...existing, gradeId]);
      // Dersin tüm mevcut sınıfları seçildiyse null ("Tüm sınıflar") olarak sakla.
      const allAvail = currentLessonAvailableGrades;
      nextMap[currentLessonNum] =
        allAvail.length > 0 && allAvail.every((id) => merged.includes(id)) ? null : merged;
      return persistMap(nextMap);
    },
    [currentLessonNum, selectedMap, currentLessonAvailableGrades, persistMap]
  );

  const removeGrade = useCallback(
    async (gradeId: number) => {
      if (!isCurrentLessonSelected) {
        setError('Sınıf düzenlemek için önce bu dersi listenize ekleyin.');
        return false;
      }
      const existing = selectedMap[currentLessonNum];
      const baseList = existing && existing.length > 0 ? existing : currentLessonAvailableGrades;
      const nextList = sortUniqueIds(baseList.filter((id) => id !== gradeId));
      if (nextList.length === 0) {
        setError('En az bir sınıf kalmalı.');
        return false;
      }
      const nextMap: SaveMap = { ...selectedMap, [currentLessonNum]: nextList };
      return persistMap(nextMap);
    },
    [isCurrentLessonSelected, selectedMap, currentLessonNum, currentLessonAvailableGrades, persistMap]
  );

  return {
    loading,
    saving,
    error,
    clearError: () => setError(null),
    lessonCount: Object.keys(selectedMap).length,
    atLessonLimit: Object.keys(selectedMap).length >= MAX_TEACHER_LESSONS,
    isCurrentLessonSelected,
    currentLessonNum,
    teacherLessons,
    addableLessons,
    teacherGrades,
    addableGrades,
    addLesson,
    removeLesson,
    addGrade,
    removeGrade,
  };
}
