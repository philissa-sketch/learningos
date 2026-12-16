import { useMemo, useState } from 'react';
import { searchGlossary, termsById } from '../lib/glossary.js';
import { Empty, Heading, Panel } from './ui.jsx';

/** One term, with everything the glossary knows about it. */
function TermCard({ term, school, onOpenTerm, onOpenLesson }) {
  const usedIn = (school.lessons || []).filter((l) => (l.terms || []).includes(term.id));
  const seeAlso = termsById(school.glossary || [], term.seeAlso || []);
  return (
    <Panel>
      <p className="text-lg font-semibold text-ink-100">{term.term}</p>
      {term.aka?.length > 0 && <p className="text-xs text-ink-500">Also called: {term.aka.join(', ')}</p>}
      <p className="mt-2 text-sm text-ink-100">{term.meaning}</p>
      {term.inSoftware && (
        <p className="mt-2 text-sm text-ink-300">
          <span className="text-ink-500">Where it shows up in the software: </span>
          {term.inSoftware}
        </p>
      )}
      {term.whyItMatters && (
        <p className="mt-2 text-sm text-ink-300">
          <span className="text-ink-500">Why it matters to the money: </span>
          {term.whyItMatters}
        </p>
      )}
      {seeAlso.length > 0 && (
        <p className="mt-2 text-sm text-ink-500">
          See also:{' '}
          {seeAlso.map((t, i) => (
            <span key={t.id}>
              {i > 0 && ', '}
              <button type="button" className="text-signal-cyan hover:underline" onClick={() => onOpenTerm(t.id)}>
                {t.term}
              </button>
            </span>
          ))}
        </p>
      )}
      {usedIn.length > 0 && (
        <p className="mt-2 text-sm text-ink-500">
          Taught in:{' '}
          {usedIn.map((l, i) => (
            <span key={l.id}>
              {i > 0 && ', '}
              <button type="button" className="text-signal-cyan hover:underline" onClick={() => onOpenLesson(l.id)}>
                {l.title}
              </button>
            </span>
          ))}
        </p>
      )}
    </Panel>
  );
}

/**
 * Search the school's glossary. Built to be used mid-conversation: the box has
 * focus on arrival and results update on every keystroke.
 */
export function GlossaryScreen({ school, focusTermId, onOpenTerm, onOpenLesson }) {
  const [query, setQuery] = useState('');
  const [subject, setSubject] = useState('');
  const glossary = school.glossary || [];
  const results = useMemo(
    () => searchGlossary(glossary, query, { subject: subject || null }),
    [glossary, query, subject]
  );
  const focused = focusTermId ? termsById(glossary, [focusTermId])[0] : null;

  return (
    <div className="space-y-4">
      <Heading sub={`${glossary.length} term${glossary.length === 1 ? '' : 's'}`}>Glossary</Heading>
      <div className="flex flex-wrap gap-2">
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search a term, an abbreviation, or a word in its meaning"
          className="min-w-[16rem] flex-1 rounded-lg border border-space-700 bg-space-900 px-3 py-2 text-sm text-ink-100"
        />
        {(school.subjects || []).length > 1 && (
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="rounded-lg border border-space-700 bg-space-900 px-3 py-2 text-sm text-ink-100"
          >
            <option value="">All subjects</option>
            {school.subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        )}
      </div>
      {focused && !query && <TermCard term={focused} school={school} onOpenTerm={onOpenTerm} onOpenLesson={onOpenLesson} />}
      {glossary.length === 0 ? (
        <Empty title="No terms yet">Terms are added to this school's glossary file, once, and lessons point at them.</Empty>
      ) : results.length === 0 ? (
        <Empty title="Nothing matches">Try a shorter word, or the abbreviation.</Empty>
      ) : (
        results
          .filter((t) => !(focused && !query && t.id === focused.id))
          .map((t) => <TermCard key={t.id} term={t} school={school} onOpenTerm={onOpenTerm} onOpenLesson={onOpenLesson} />)
      )}
    </div>
  );
}
