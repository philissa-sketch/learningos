import { useEffect, useMemo, useState } from 'react';
import { SelfStudyApp } from '../../../kits/self-study/screens/SelfStudyApp.jsx';
import { CourseBuilder } from '../../../kits/self-study/screens/CourseBuilder.jsx';
import { allProblems, courseToSchool, emptyCourse } from '../../../kits/self-study/lib/courseFile.js';
import { loadCourse, records, saveCourse } from '../db/db.js';

/**
 * A school made in the app (Dec 21, 2026). No course yet, or one still
 * missing pieces: the builder. A finished course: the kit's study screens,
 * with "Edit course" in the header to come back here.
 */
export function Study({ onSignOut }) {
  const [course, setCourse] = useState(undefined);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadCourse().then((c) => setCourse(c), (e) => setError(String(e?.message || e)));
  }, []);

  const ready = useMemo(() => course && allProblems(course).length === 0, [course]);
  const school = useMemo(() => (ready ? courseToSchool(course) : null), [course, ready]);

  if (error) return <p className="p-6 text-sm text-signal-red">Could not open this course: {error}</p>;
  if (course === undefined) return <p className="p-6 text-sm text-ink-500">Opening…</p>;

  if (editing || !ready) {
    return (
      <div className="min-h-screen bg-space-900 text-ink-100">
        <CourseBuilder
          initial={course || emptyCourse()}
          onSave={async (c) => { await saveCourse(c); setCourse(c); }}
          onStudy={(c) => { setCourse(c); setEditing(false); }}
          onCancel={ready ? () => setEditing(false) : null}
        />
        {onSignOut && (
          <p className="pb-6 text-center text-xs">
            <button type="button" onClick={onSignOut} className="text-ink-500 hover:text-ink-100">Sign out</button>
          </p>
        )}
      </div>
    );
  }

  return <SelfStudyApp key={course.savedAt || 'course'} school={school} records={records} onSignOut={onSignOut} onEditCourse={() => setEditing(true)} />;
}
