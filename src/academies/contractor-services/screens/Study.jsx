import { SelfStudyApp } from '../../../kits/self-study/screens/SelfStudyApp.jsx';
import { school } from '../school/school.js';
import { records } from '../db/db.js';

/** The kit, with this school's content and this school's own records. Nothing else belongs here. */
export function Study({ onSignOut }) {
  return <SelfStudyApp school={school} records={records} onSignOut={onSignOut} />;
}
