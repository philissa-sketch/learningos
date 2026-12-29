// ---------------------------------------------------------------------------
// THE NAVIGATION — six destinations, not twelve.
//
// Gigi's own grouping, in her words, from the post-build backlog §3:
//
//     My Plan · My Courses · My Lessons  -> one tab
//     Today · Check-In                   -> one tab
//     My Greenhouse · Market             -> one tab
//     everything about the diagnostic    -> its own tab
//     Import · Export · Backup           -> all under Settings
//
// Her list contained one contradiction and she settled it: the "Check-In" that
// belongs on Today is her DAILY check-in — the morning warm-up — and the
// diagnostic Check-In gets its own tab with her levels inside it.
//
// ---- WHY A SECTION ID IS AN OLD VIEW ID ----
//
// Every section below is named after the view it replaces. That is not laziness,
// it is the migration. Twelve tabs' worth of `onNavigate('plan')` calls live
// scattered through Home, the schedule blocks, the lesson screens and the
// Grown-Up Corner, and `check-links` proves 46 of them resolve. If the ids had
// changed, every one of those call sites would have had to change with them, and
// the ones I missed would have gone nowhere — which looks exactly like a broken
// app to a nine-year-old.
//
// So `setView('market')` still works, unchanged, and now lights the Greenhouse
// tab with the Market section open. Nothing had to be rewritten to be moved.
// ---------------------------------------------------------------------------

// Dec 28 2026 (owner): the Home tab is gone. She never opened it — the app
// starts on Today — and what it held was already elsewhere: notes from Gigi and
// Mom now sit at the top of Today, the Greenhouse and Market have their own
// tab, and its "what to work on" list repeated Today's.
export const NAV = [
  {
    id: 'today',
    label: 'Today',
    icon: '🔔',
    // Friday finally has a home. It was reachable only from its own top-level
    // tab, which meant the catch-up day sat outside the week it belongs to.
    // Dec 28 2026 (owner): Finish Up is no longer its own screen. Its list
    // ("Still to do this week") sits at the bottom of My day; `friday` stays a
    // view id so every old link lands there, hidden from the menu.
    sections: [
      { id: 'today', label: 'My day' },
      { id: 'friday', label: 'Still to do', hidden: true }
    ]
  },
  {
    id: 'learning',
    label: 'My Learning',
    icon: '🌱',
    sections: [
      { id: 'lessons', label: 'My Lessons' },
      { id: 'plan', label: 'My Plan', hidden: true },
      { id: 'year', label: 'My Courses', hidden: true },
      { id: 'herbs', label: 'Herb Library' },
      // v3.80 — the reading check, and it needed a home here rather than only a
      // button on Today.
      //
      // ⚠️ check-links CAUGHT THIS AND WAS RIGHT. The button on Today's Planner
      // is a real door, but the rule in this app is stricter and better: every
      // screen App.jsx can render has ONE home in the nav, so "where am I" and
      // "how do I get back" always have an answer. A screen reachable only from
      // a button inside another screen is one layout change from being the sixth
      // thing here that is correct and unreachable.
      //
      // It is safe to show always: the screen says so plainly when no check is
      // written for the unit she is currently in, rather than opening blank.
      { id: 'reading', label: 'Reading check', hidden: true },
      // v3.91 — word study, and check-links caught this one too, in exactly the
      // same way and for exactly the same reason as the reading check above.
      //
      // The button on the Language Arts block is a real door, and it is the one
      // that KNOCKS — which the book reports went four months without. But the
      // rule here is stricter and better: every screen App.jsx can render has
      // ONE home in the nav, so "where am I" and "how do I get back" always have
      // an answer. A screen reachable only from a button inside another screen
      // is one layout change from being the seventh thing in this app that is
      // correct and unreachable.
      //
      // Safe to show always: the screen says so plainly when there are no words
      // for the week she is in, rather than opening blank.
      { id: 'words', label: 'Word Study' },
      // She asked for this one herself, Aug 19. The 15:40 block has existed
      // since v3.2 and opened nothing.
      { id: 'movement', label: 'Singing & Movement' },
      // Dec 20 2026 (owner, declutter audit): the Check-In tab left her bar.
      // My Levels lives here now; the Check-In keeps its one home here too,
      // hidden from the menu (taken once in August; re-measures start from
      // Grown-Up Corner, and her day links to it when one is open).
      //
      // `hidden: true` — still this tab's screen (so "where am I" has an
      // answer), but not listed on her second row. Also hidden, same day:
      // My Plan (Today opens each Khan unit), My Courses (the year view is in
      // Grown-Up Corner › All her courses), Reading check (her Reading block
      // opens it when one is due).
      { id: 'levels', label: 'My Levels' },
      { id: 'diagnostic', label: 'The Check-In', hidden: true }
    ]
  },
  {
    id: 'greenhouse',
    label: 'My Greenhouse',
    icon: '🏡',
    sections: [
      { id: 'greenhouse', label: 'My room' },
      { id: 'market', label: 'Market' }
    ]
  },
  {
    // ---- SOMETHING TO DO INSTEAD OF WALKING AWAY. Gigi, Aug 19. ----
    // Never locked — her call. The screen says what is left on the day and
    // then gets out of the way. See components/Games/GamesView.jsx.
    id: 'play',
    label: 'Play',
    icon: '🎲',
    sections: [{ id: 'games', label: 'Play' }]
  },
  // Sept 24 2026, Gigi: "I'd like there to be an Academic Center like Lamar's
  // where it will have book reports, projects, etc." The bar is full at
  // MAX_TABS, so the Journal tab became the Academic Center, with the Journal
  // as its second section. Every onNavigate('journal') still opens the Journal.
  {
    id: 'journal',
    label: 'Academic Center',
    icon: '🎓',
    sections: [
      { id: 'academic', label: 'Academic Center' },
      { id: 'journal', label: 'Journal' }
    ]
  }
];

/** Every section id in the app — i.e. every value `view` may hold. */
export const ALL_VIEWS = NAV.flatMap((t) => t.sections.map((s) => s.id));

/** Which top-level tab a view belongs to. */
export function tabForView(view) {
  return NAV.find((t) => t.sections.some((s) => s.id === view)) || null;
}

/** The sections of the tab a view belongs to. One-section tabs get no sub-row. */
export function sectionsFor(view) {
  const tab = tabForView(view);
  const shown = (tab?.sections || []).filter((s) => !s.hidden);
  if (shown.length < 2) return [];
  return shown;
}

/** Where a tab opens when she taps it: its first section. */
export function defaultViewFor(tabId) {
  const tab = NAV.find((t) => t.id === tabId);
  return tab ? tab.sections[0].id : 'today';
}

/**
 * The bar she must never have to scroll.
 *
 * Twelve tabs wrapped onto two rows on Gigi's screen, which is how a child ends
 * up never finding My Courses. Guarded by check-links so a future addition has
 * to displace something rather than quietly making the row longer again.
 */
export const MAX_TABS = 7;

// ---------------------------------------------------------------------------
// THE GROWN-UP CORNER — six groups, not eleven panels.
//
// The other half of Gigi's §3: "Import · Export · Backup — all under Settings."
// They were three separate places. Loading her data was its own top-level tab,
// downloading a backup was buried at the bottom of Settings, and there was no
// export in the other direction at all (§4.3, still owed).
//
// Same migration trick as the child's nav: a SECTION id is the old TAB id, so
// every `setTab('remeasure')` in a nine-hundred-line file keeps working and
// nothing had to be rewritten to be moved.
// ---------------------------------------------------------------------------

export const PARENT_NAV = [
  {
    id: 'report',
    label: 'Report',
    // Dec 28 2026 (owner): the More tab is gone. Strand detail sits beside
    // Re-measure, Goals (kept, owner's choice) and the Annual report join
    // Report. The Answer history screen was removed; every answer is still saved.
    sections: [
      { id: 'report', label: 'One-page report' },
      { id: 'remeasure', label: 'Re-measure', badge: 'floor' },
      { id: 'strands', label: 'Strand detail' },
      { id: 'goals', label: 'Goals' },
      { id: 'hours', label: 'Hours (Georgia)' },
      { id: 'annual', label: 'Annual report' }
    ]
  },
  {
    id: 'gradebook',
    label: 'Gradebook',
    badge: 'attempts',
    sections: [
      { id: 'gradebook', label: 'Grades' },
      { id: 'khan', label: 'Khan grades' },
      { id: 'writingpieces', label: 'Writing pieces' }
    ]
  },
  {
    id: 'work',
    label: 'Her work',
    badge: 'pending',
    // Dec 28 2026 (owner): Mom's OK comes first — round 2 projects and book
    // reports wait here before they count.
    sections: [
      { id: 'momok', label: 'Mom’s OK' },
      { id: 'journal', label: 'Her journal', badge: 'journal' },
      { id: 'rewards', label: 'Rewards', badge: 'pending' }
    ]
  },
  {
    id: 'messages',
    label: 'Write to her',
    sections: [{ id: 'messages', label: 'Write to her' }]
  },
  {
    id: 'day',
    label: 'Her day',
    sections: [
      { id: 'schedule', label: 'Her day' },
      // Dec 28 2026 (owner): the Sunday materials list for Mom.
      { id: 'materials', label: 'Materials' },
      // Oct 27 2026: every course, reached or not, so a grown-up can confirm they are all there.
      { id: 'courses', label: 'All her courses' },
      // Sept 30 2026: the weekly Kahoot / Blooket / Gimkit routine. Gigi: "put it in the Grown-up corner."
      { id: 'games', label: 'Review games' },
      // Nov 30 2026: the Skills Block (lib/skillsBlock.js). Sits beside her
      // schedule and her courses for the same reason they do — it is part of
      // her day, not a test result, which is why it is not under Gradebook.
      { id: 'skillsblock', label: 'Skills Block' }
    ]
  },
  {
    // Gigi's line, kept: Import · Export · Backup all under Settings.
    id: 'settings',
    label: 'Settings',
    sections: [
      { id: 'import', label: 'Bring her work here' },
      { id: 'settings', label: 'Backup & settings' }
    ]
  }
];

export const ALL_PARENT_VIEWS = PARENT_NAV.flatMap((t) => t.sections.map((s) => s.id));

export function parentTabForView(view) {
  return PARENT_NAV.find((t) => t.sections.some((s) => s.id === view)) || null;
}

export function parentSectionsFor(view) {
  const tab = parentTabForView(view);
  if (!tab || tab.sections.length < 2) return [];
  return tab.sections;
}

export function defaultParentViewFor(tabId) {
  const tab = PARENT_NAV.find((t) => t.id === tabId);
  return tab ? tab.sections[0].id : 'report';
}

/** The group that must hold every way data enters or leaves the app. */
export const DATA_GROUP = 'settings';
