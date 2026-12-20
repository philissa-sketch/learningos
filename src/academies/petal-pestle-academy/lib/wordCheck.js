// Words First's quick check, pure so a check can run it (Dec 20 2026).
/** A stable shuffle, so the choices don't jump around on every render. */
function seededOrder(list, seed) {
  let h = 0;
  for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return [...list]
    .map((x, i) => ({ x, k: ((h ^ (i * 2654435761)) >>> 0) % 1000003 }))
    .sort((a, b) => a.k - b.k)
    .map((o) => o.x);
}

/** Up to 3 choices per meaning: the right word plus two others from the lesson. */
export function buildWordCheck(glossary, lessonId = '') {
  const words = (glossary || []).map((g) => g.word);
  if (words.length < 2) return [];
  return glossary.map((g, i) => {
    const others = seededOrder(words.filter((w) => w !== g.word), `${lessonId}|${i}`).slice(0, 2);
    return { word: g.word, plain: g.plain, choices: seededOrder([g.word, ...others], `${lessonId}|c${i}`) };
  });
}

