import { useMemo } from 'react';
import { useAppStore } from '../store/useAppStore.js';
import { makeLessonGate } from './lessonFirst.js';

/** The lesson-first rule (lib/lessonFirst.js), read from the open school's saved work. */
export function useLessonGate() {
  const lessonProgress = useAppStore((s) => s.lessonProgress);
  const units = useAppStore((s) => s.khanAcademyAssignments);
  const academicAssignments = useAppStore((s) => s.academicAssignments);
  const writingEntries = useAppStore((s) => s.writingEntries);
  return useMemo(
    () => makeLessonGate({ lessonProgress, units, academicAssignments, writingEntries }),
    [lessonProgress, units, academicAssignments, writingEntries]
  );
}
