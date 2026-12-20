// ---------------------------------------------------------------------------
// WORDS FIRST — the lesson's key words come BEFORE the lesson (Dec 20 2026).
//
// Her vocabulary tests average 33% while spelling is 97%: she can spell the
// words and does not yet know what they mean. The glossary used to sit AFTER
// the lesson text, so she met each word cold, in a hard sentence, and saw its
// meaning only at the end. Now she meets the meanings first, then reads.
//
// The quick check underneath is a game, not a test: nothing is saved, nothing
// is graded, no coins move, and a wrong tap just says "try another one". The
// lesson below is never locked behind it — it is the warm-up, not a gate.
// She reads it herself (owner, Dec 20: no automatic read-aloud).
// ---------------------------------------------------------------------------
import { useMemo, useState } from 'react';
import { buildWordCheck } from '../../lib/wordCheck.js';

export function WordsFirst({ glossary, lessonId }) {
  const items = useMemo(() => buildWordCheck(glossary, lessonId), [glossary, lessonId]);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [finished, setFinished] = useState(false);

  if (!glossary?.length) return null;
  const item = items[index];
  const right = picked != null && item && picked === item.word;

  function next() {
    setPicked(null);
    if (index + 1 >= items.length) setFinished(true);
    else setIndex(index + 1);
  }

  return (
    <section className="mt-5 rounded-petal border-2 border-gold-500/45 bg-gold-300/15 px-5 py-4">
      <p className="label-caps">Words first</p>
      <p className="mt-1 text-xs text-ink-700">
        Read each word and what it means. You will see them in the lesson.
      </p>
      <dl className="mt-3 space-y-2">
        {glossary.map((g) => (
          <div key={g.word} className="rounded-xl border border-cream-300 bg-white px-3.5 py-2.5">
            <dt className="text-sm font-700 text-ink-900">{g.word}</dt>
            <dd className="mt-0.5 text-[0.9rem] leading-relaxed text-ink-700">{g.plain}</dd>
          </div>
        ))}
      </dl>

      {items.length > 0 && (
        <div className="mt-4 rounded-xl border border-cream-300 bg-white px-4 py-3">
          {finished ? (
            <p className="text-sm font-700 text-sage-700">✓ You know your words. Now read the lesson.</p>
          ) : (
            <>
              <p className="label-caps text-ink-500">
                Quick check · {index + 1} of {items.length}
              </p>
              <p className="mt-1 text-[0.95rem] text-ink-900">Which word means: “{item.plain}”</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {item.choices.map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => setPicked(w)}
                    className={`rounded-full border-2 px-4 py-1.5 text-sm font-700 ${
                      picked === w
                        ? w === item.word
                          ? 'border-sage-700 bg-sage-300/40 text-sage-700'
                          : 'border-clay-500 bg-clay-500/10 text-ink-700'
                        : 'border-cream-300 bg-white text-ink-900 hover:border-lavender-500'
                    }`}
                  >
                    {w}
                  </button>
                ))}
              </div>
              {picked != null && !right && <p className="mt-2 text-xs text-ink-700">Not that one. Look at the meanings above and try another.</p>}
              {right && (
                <button type="button" onClick={next} className="mt-3 rounded-full bg-lavender-500 px-4 py-1.5 text-sm font-700 text-white">
                  {index + 1 >= items.length ? 'Done' : 'Next word →'}
                </button>
              )}
            </>
          )}
        </div>
      )}
    </section>
  );
}
