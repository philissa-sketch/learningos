// ---------------------------------------------------------------------------
// TOPIC WEEKS — one topic all week, with repetition (round 2, from Jan 4 2027).
//
// Gigi, Dec 28 2026: "if talking about clouds clouds should be taught the
// whole week… repetition is key." Approved week:
//   Mon  key words + video          → step 'keywords'
//   Tue  read + hands-on            → the week's lessons (activity = hands-on)
//   Wed  game                       → step 'game'
//   Thu  re-read + explain back     → step 'explain'
//   Fri  test on that topic only    → the week test (opens after 'explain')
//
// Courses that meet only Tue/Thu do the same steps in order: key words and the
// first lesson on Tuesday, the game, second lesson and explain-back on
// Thursday. The steps go IN ORDER, not by calendar day, so a missed day never
// locks her out: whatever comes next is what she does next.
//
// Her work is saved in meta `topicWork`:
//   { [weekId]: { keyWordsAt, matched, gameAt, gameBest, explain: {lessonId: text}, explainAt } }
// ---------------------------------------------------------------------------

import { lessonById } from '../data/lessons/appCourses.js';
import { round2On } from './round2.js';

/**
 * Courses taught as topic weeks. Herbalism and Science Lab first (Dec 29);
 * Social Studies and Human Body joined Dec 29 for Jan 4 (planned by Jan 11).
 * Every Q1/Q2 week of all four has glossary words and a video
 * (check-topic-weeks.mjs).
 */
export const TOPIC_WEEK_COURSES = ['herbalism', 'sciencelab', 'social', 'humanbody'];

/** Words she writes, at least, to explain a lesson back. */
export const EXPLAIN_MIN_WORDS = 8;

export function topicWeeksOn(courseId, day = new Date()) {
  return TOPIC_WEEK_COURSES.includes(courseId) && round2On(day);
}

/** The week's key words (from every lesson's glossary, no repeats) and videos. */
export function topicWeekFor(week) {
  const lessons = (week?.lessons || []).map((id) => lessonById(id)).filter(Boolean);
  const seen = new Set();
  const keyWords = [];
  for (const l of lessons) {
    for (const g of l.glossary || []) {
      const k = String(g.word).toLowerCase();
      if (seen.has(k)) continue;
      seen.add(k);
      keyWords.push({ word: g.word, plain: g.plain, lessonId: l.id });
    }
  }
  const vids = new Set();
  const videos = [];
  for (const l of lessons) {
    if (l.video?.url && !vids.has(l.video.url)) {
      vids.add(l.video.url);
      videos.push({ ...l.video, lessonId: l.id, lessonTitle: l.title });
    }
  }
  return { weekId: week?.id, title: week?.title, lessons, keyWords, videos };
}

const words = (t) => String(t || '').trim().split(/\s+/).filter(Boolean).length;

/** Has she explained every lesson of the week back in her own words? */
export function explainDone(week, work = {}) {
  const ex = work?.explain || {};
  return (week?.lessons || []).every((id) => words(ex[id]) >= EXPLAIN_MIN_WORDS);
}

/**
 * The topic-week step before a lesson or the test, or null.
 * @param phase 'start' (no lesson of the week counts yet) or 'beforeTest'
 */
export function topicStepFor(week, work, phase) {
  const w = work || {};
  if (phase === 'start') return w.keyWordsAt ? null : 'keywords';
  if (phase === 'beforeTest') {
    if (!w.keyWordsAt) return 'keywords';
    if (!w.gameAt) return 'game';
    if (!explainDone(week, w)) return 'explain';
  }
  return null;
}

/** A word-match round: each word with its meaning, shuffled the same way for a seed. */
export function matchRound(keyWords, seedText = '', size = 6) {
  let h = 2166136261;
  for (const ch of String(seedText)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0;
  const rnd = () => {
    h = (Math.imul(h, 1664525) + 1013904223) >>> 0;
    return h / 4294967296;
  };
  const pool = [...(keyWords || [])].filter((k) => k.plain);
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rnd() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const pick = pool.slice(0, size);
  const meanings = pick.map((k) => k.plain);
  for (let i = meanings.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rnd() * (i + 1));
    [meanings[i], meanings[j]] = [meanings[j], meanings[i]];
  }
  return { words: pick, meanings };
}
