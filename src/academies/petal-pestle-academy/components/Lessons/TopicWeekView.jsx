// ---------------------------------------------------------------------------
// TopicWeekView — the topic-week steps around the lessons (round 2, Dec 28 2026).
//   keywords  the week's key words, the video(s), and a match check
//   game      a word-match game with the week's words (best score kept)
//   explain   re-read and explain each lesson back in her own words
// See lib/topicWeek.js. Nothing here is graded; finishing it opens the next
// step (the lessons, then the Friday test).
// ---------------------------------------------------------------------------
import { useMemo, useState } from 'react';
import { useAppStore } from '../../store/useAppStore.js';
import { MarigoldMessage } from '../Mentor/MarigoldMessage.jsx';
import { topicWeekFor, matchRound, EXPLAIN_MIN_WORDS } from '../../lib/topicWeek.js';

const btn = 'rounded-full px-5 py-2 text-sm font-700';
const primary = `${btn} bg-sage-700 text-white hover:bg-sage-500 disabled:cursor-not-allowed disabled:opacity-40`;

export function MatchGame({ keyWords, seed, onDone, size = 6 }) {
  const round = useMemo(() => matchRound(keyWords, seed, size), [keyWords, seed, size]);
  const [pickedWord, setPickedWord] = useState(null);
  const [matched, setMatched] = useState({}); // word -> meaning
  const [misses, setMisses] = useState(0);
  const [flash, setFlash] = useState(null);
  const total = round.words.length;
  const done = Object.keys(matched).length === total;
  function tapMeaning(m) {
    if (!pickedWord) return;
    const k = round.words.find((w) => w.word === pickedWord);
    if (k && k.plain === m) {
      setMatched((x) => ({ ...x, [pickedWord]: m }));
      setFlash('Yes!');
    } else {
      setMisses((n) => n + 1);
      setFlash('Not that one. Try again.');
    }
    setPickedWord(null);
  }
  const used = new Set(Object.values(matched));
  return (
    <div data-match-game>
      <p className="text-sm text-ink-700">Tap a word, then tap what it means.</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <div className="space-y-2">
          {round.words.map((w) => (
            <button
              key={w.word}
              type="button"
              disabled={Boolean(matched[w.word])}
              onClick={() => setPickedWord(w.word)}
              className={`block w-full rounded-petal border-2 px-3 py-2 text-left text-sm font-700 ${
                matched[w.word] ? 'border-sage-500 bg-sage-300/30' : pickedWord === w.word ? 'border-lavender-500 bg-lavender-300/30' : 'border-cream-300 bg-white'
              }`}
            >
              {w.word}
            </button>
          ))}
        </div>
        <div className="space-y-2">
          {round.meanings.map((m) => (
            <button
              key={m}
              type="button"
              disabled={used.has(m)}
              onClick={() => tapMeaning(m)}
              className={`block w-full rounded-petal border-2 px-3 py-2 text-left text-sm ${used.has(m) ? 'border-sage-500 bg-sage-300/30' : 'border-cream-300 bg-white'}`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>
      {flash && <p className="mt-2 text-xs text-ink-700">{flash}</p>}
      {done && (
        <button type="button" onClick={() => onDone({ total, misses })} className={`${primary} mt-4`}>
          Done ({total} matched{misses ? `, ${misses} ${misses === 1 ? 'miss' : 'misses'}` : ', no misses'})
        </button>
      )}
    </div>
  );
}

export function TopicWeekView({ week, step, onExit }) {
  const saveTopicWork = useAppStore((s) => s.saveTopicWork);
  const work = useAppStore((s) => (s.topicWork || {})[week.id]) || {};
  const topic = useMemo(() => topicWeekFor(week), [week]);
  const [watched, setWatched] = useState({});
  const [explain, setExplain] = useState(() => ({ ...(work.explain || {}) }));
  const [saving, setSaving] = useState(false);
  const seed = `${week.id}|${step}|${new Date().toDateString()}`;

  async function save(patch) {
    if (saving) return;
    setSaving(true);
    await saveTopicWork(week.id, patch);
    setSaving(false);
    onExit();
  }

  const count = (t) => String(t || '').trim().split(/\s+/).filter(Boolean).length;
  let body = null;
  let say = '';
  if (step === 'keywords') {
    say = `This week is all about ${week.title}. Learn the key words, watch the video, then match the words.`;
    const allWatched = topic.videos.every((v) => watched[v.url]);
    body = (
      <div data-topic-keywords>
        <h2 className="font-display text-xl text-ink-900">Key words</h2>
        <ul className="mt-2 space-y-2">
          {topic.keyWords.map((k) => (
            <li key={k.word} className="rounded-petal border border-cream-300 bg-white px-3 py-2 text-sm">
              <span className="font-700 text-ink-900">{k.word}</span>: {k.plain}
            </li>
          ))}
        </ul>
        {topic.videos.length > 0 && (
          <>
            <h2 className="mt-5 font-display text-xl text-ink-900">Watch</h2>
            <p className="text-xs text-ink-700">Listen for the key words. Tap “I watched it” when you finish.</p>
            <ul className="mt-2 space-y-2">
              {topic.videos.map((v) => (
                <li key={v.url} className="flex flex-wrap items-center gap-2 rounded-petal border border-cream-300 bg-white px-3 py-2 text-sm">
                  <a href={v.url} target="_blank" rel="noreferrer" className="font-700 text-lavender-700 underline">
                    ▶ {v.title}
                  </a>
                  <span className="text-xs text-ink-500">{v.minutes ? `${v.minutes} min` : ''}</span>
                  <button
                    type="button"
                    onClick={() => setWatched((w) => ({ ...w, [v.url]: true }))}
                    className={`ml-auto rounded-full px-3 py-1 text-xs font-700 ${watched[v.url] ? 'bg-sage-300/50 text-ink-900' : 'bg-cream-200 text-ink-700'}`}
                  >
                    {watched[v.url] ? '✓ Watched' : 'I watched it'}
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
        <h2 className="mt-5 font-display text-xl text-ink-900">Match the words</h2>
        {allWatched ? (
          <MatchGame keyWords={topic.keyWords} seed={seed} onDone={(r) => save({ keyWordsAt: new Date().toISOString(), matched: r })} />
        ) : (
          <p className="text-sm text-ink-700">Watch the video first, then the match opens.</p>
        )}
      </div>
    );
  } else if (step === 'game') {
    say = `Word game time! Match this week’s ${week.title} words.`;
    body = (
      <MatchGame
        keyWords={topic.keyWords}
        seed={seed}
        size={Math.min(8, topic.keyWords.length)}
        onDone={(r) => save({ gameAt: new Date().toISOString(), gameBest: Math.max(work.gameBest ?? -1, r.total - r.misses), gameTotal: r.total })}
      />
    );
  } else {
    say = `Read each lesson again, then tell it back in your own words. Write at least ${EXPLAIN_MIN_WORDS} words for each one.`;
    const ready = topic.lessons.every((l) => count(explain[l.id]) >= EXPLAIN_MIN_WORDS);
    body = (
      <div data-topic-explain>
        {topic.lessons.map((l) => (
          <label key={l.id} className="mb-4 block">
            <span className="font-display text-lg text-ink-900">{l.title}</span>
            <span className="block text-xs text-ink-700">What did you learn? Tell it like you are teaching Mom.</span>
            <textarea
              rows={3}
              value={explain[l.id] || ''}
              onChange={(e) => setExplain((x) => ({ ...x, [l.id]: e.target.value }))}
              className="mt-1 w-full rounded-petal border border-cream-300 px-3 py-2 text-sm"
            />
            <span className="text-[0.7rem] text-ink-500">
              {count(explain[l.id])} of {EXPLAIN_MIN_WORDS} words
            </span>
          </label>
        ))}
        <button type="button" disabled={!ready || saving} onClick={() => save({ explain, explainAt: new Date().toISOString() })} className={primary}>
          {saving ? 'Saving…' : 'I explained it all'}
        </button>
      </div>
    );
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-8">
      <button type="button" onClick={onExit} className="text-xs font-700 text-ink-700">
        ← My lessons
      </button>
      <p className="label-caps mt-3">
        Week {week.n} topic · {week.title}
      </p>
      <div className="mt-3">
        <MarigoldMessage text={say} size="sm" />
      </div>
      <div className="mt-5">{body}</div>
    </main>
  );
}

export default TopicWeekView;
