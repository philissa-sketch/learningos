import { useEffect, useState } from 'react';
import { Button, Panel } from './ui.jsx';

const isWebAddress = (url) => /^https?:\/\/\S+$/i.test((url || '').trim());

/**
 * "Read more" for one lesson: the links the school wrote into the lesson, plus
 * links the learner adds herself (a video, an article). Her own links are kept
 * in this school's database in this browser, like the rest of her records.
 * Every link opens in a new tab.
 */
export function ReadMore({ lesson, records }) {
  const fixed = lesson.resources || [];
  const [mine, setMine] = useState([]);
  const [adding, setAdding] = useState(false);
  const [label, setLabel] = useState('');
  const [url, setUrl] = useState('');
  const [error, setError] = useState(null);

  useEffect(() => {
    let live = true;
    records?.lessonLinks?.(lesson.id).then((links) => live && setMine(links)).catch(() => {});
    return () => {
      live = false;
    };
  }, [lesson.id, records]);

  const save = async (next) => {
    try {
      await records.setLessonLinks(lesson.id, next);
      setMine(next);
      setError(null);
    } catch (e) {
      setError(String(e?.message || e));
    }
  };

  const add = async () => {
    if (!isWebAddress(url)) {
      setError('That does not look like a web address. It should start with https://');
      return;
    }
    await save([...mine, { label: label.trim() || url.trim(), url: url.trim(), addedAt: new Date().toISOString() }]);
    setLabel('');
    setUrl('');
    setAdding(false);
  };

  const remove = (i) => {
    if (window.confirm(`Remove "${mine[i].label}" from this lesson?`)) save(mine.filter((_, n) => n !== i));
  };

  const link = (l, key, extra = null) => (
    <li key={key} className="flex items-center justify-between gap-3">
      <a href={l.url} target="_blank" rel="noopener noreferrer" className="text-sm text-signal-cyan hover:underline">
        {l.label}
      </a>
      {extra}
    </li>
  );

  return (
    <Panel>
      <p className="mb-2 text-xs uppercase tracking-wide text-ink-500">Read more</p>
      {fixed.length === 0 && mine.length === 0 && <p className="text-sm text-ink-500">No links yet.</p>}
      <ul className="space-y-1">
        {fixed.map((l, i) => link(l, `f${i}`))}
        {mine.map((l, i) =>
          link(
            l,
            `m${i}`,
            <span className="flex items-center gap-2 text-xs text-ink-500">
              added by you
              <button type="button" onClick={() => remove(i)} className="hover:text-signal-red">
                remove
              </button>
            </span>
          )
        )}
      </ul>
      {records?.setLessonLinks && (
        <div className="mt-3">
          {adding ? (
            <div className="space-y-2">
              <input
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                placeholder="What it is (for example: video on 1099s)"
                className="w-full rounded border border-space-700 bg-space-900 px-2 py-1 text-sm text-ink-100"
              />
              <input
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://…"
                className="w-full rounded border border-space-700 bg-space-900 px-2 py-1 text-sm text-ink-100"
              />
              <div className="flex gap-2">
                <Button onClick={add}>Save link</Button>
                <Button kind="secondary" onClick={() => setAdding(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <Button kind="secondary" onClick={() => setAdding(true)}>
              Add a link
            </Button>
          )}
          {error && <p className="mt-2 text-sm text-signal-red">{error}</p>}
        </div>
      )}
    </Panel>
  );
}
