// Öğretmen sınıf ve öğrenci katılım kodu ortak tip & yardımcıları (2026-12-28 — Faz 1).
import { randomInt } from 'crypto';

export const MAX_CLASSES_PER_TEACHER = 30;
export const MAX_CLASS_NAME_LEN = 80;
export const MAX_META_LEN = 60;
export const MAX_ASSIGNMENT_TITLE_LEN = 120;
export const MAX_ASSIGNMENTS_PER_CLASS = 30;
const JOIN_CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
export const JOIN_CODE_LENGTH = 6;

export type TeacherClassSummary = {
  id: string;
  name: string;
  gradeName: string | null;
  lessonName: string | null;
  joinCode: string;
  isActive: boolean;
  memberCount: number;
  createdAt: string;
  updatedAt: string;
};

export type TeacherClassMemberItem = {
  studentId: string;
  displayName: string;
  joinedAt: string;
  weeklySolved: number;
  weeklyCorrect: number;
  lastActiveAt: string | null;
};

export type StrugglingTopicItem = {
  topicId: number;
  title: string;
  answered: number;
  correct: number;
  accuracy: number;
};

export type TeacherClassAnalytics = {
  activeThisWeek: number;
  totalMembers: number;
  weeklyTotalSolved: number;
  weeklyAccuracy: number | null;
  strugglingTopics: StrugglingTopicItem[];
};

export type TeacherClassDetail = TeacherClassSummary & {
  members: TeacherClassMemberItem[];
  analytics: TeacherClassAnalytics;
};

export type StudentClassItem = {
  classId: string;
  name: string;
  gradeName: string | null;
  lessonName: string | null;
  teacherName: string;
  joinedAt: string;
};

export type TeacherClassAssignmentItem = {
  id: string;
  classId: string;
  title: string;
  topicId: number | null;
  topicTitle: string | null;
  targetQuestionCount: number;
  dueDate: string | null;
  note: string | null;
  isActive: boolean;
  createdAt: string;
  completedCount: number;
  totalMembers: number;
};

export type StudentAssignmentItem = {
  id: string;
  classId: string;
  className: string;
  title: string;
  topicTitle: string | null;
  targetQuestionCount: number;
  solvedCount: number;
  dueDate: string | null;
  note: string | null;
  createdAt: string;
};

export function generateJoinCode(): string {
  let code = '';
  for (let i = 0; i < JOIN_CODE_LENGTH; i++) {
    code += JOIN_CODE_ALPHABET[randomInt(0, JOIN_CODE_ALPHABET.length)];
  }
  return code;
}

export function normalizeJoinCode(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  return raw.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 12);
}

export function isValidUuid(value: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);
}
