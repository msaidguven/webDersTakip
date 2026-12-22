import type React from 'react';

export type CustomSlideLayoutType =
  | 'cover'
  | 'objectives'
  | 'concepts'
  | 'comparison'
  | 'process'
  | 'infographic'
  | 'diagram'
  | 'example'
  | 'summary'
  | 'discussion';

export interface CustomSlideDefinition {
  id: string;
  order: number;
  title: string;
  subtitle?: string;
  layout: CustomSlideLayoutType;
  learningObjective: string;
  accentColor: string;
  /** Kısa tahta notu / dikkat uyarısı (isteğe bağlı) */
  teacherNote?: string;
}

export interface CustomSlideProps {
  slide: CustomSlideDefinition;
  index: number;
  total: number;
  project: CustomSlideDeckProject;
}

export interface CustomSlideDeckProject {
  id: string;
  slug: string;
  gradeLabel: string;
  subjectLabel: string;
  unitLabel: string;
  topicTitle: string;
  sourceRoute: string;
  outcomes: string[];
  slides: CustomSlideDefinition[];
}

export interface LoadedCustomSlidePreview {
  project: CustomSlideDeckProject;
  slideComponents: Record<string, React.ComponentType<CustomSlideProps>>;
}

export interface TopicSlidePreviewMeta {
  slug: string;
  topicRoute: string;
  title: string;
  slideCount: number;
  load: () => Promise<LoadedCustomSlidePreview>;
}
