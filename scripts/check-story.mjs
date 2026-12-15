import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const dataSource = fs.readFileSync(new URL('../js/vn-data.js', import.meta.url), 'utf8');
const engineSource = fs.readFileSync(new URL('../js/vn.js', import.meta.url), 'utf8');
const context = { window: {} };
vm.createContext(context);
vm.runInContext(dataSource, context);
const D = context.window.VN_DATA;

assert.match(engineSource, /endingScale: state\.endingScale/, 'save() must persist the ending scale');
assert.match(engineSource, /function savedEndingScale/, 'resume must recover legacy ending scales');
assert.match(engineSource, /endingScale: savedEndingScale\(saved\)/, 'resume must use the recovered ending scale');
assert.match(engineSource, /scoreCeilingCache = playableScoreCeiling\(\)/, 'maxScore must use the playable ceiling');
assert.doesNotMatch(engineSource, /D\.end\.maxScore/, 'maxScore must not fall back to a hardcoded total');
assert.match(engineSource, /opt\.end \|\| opt\.finish/, 'finish options must be terminal in the score walk');
assert.match(engineSource, /epiId: epiBeatId/, 'save() must persist the epilogue beat id');
assert.match(engineSource, /function savedEpiIndex/, 'resume must map legacy epilogue indexes');
assert.match(engineSource, /epiIndex = savedEpiIndex\(saved\)/, 'resume must use the mapped epilogue index');
assert.doesNotMatch(engineSource, /epiIndex = saved\.epi \|\| 0/, 'resume must not trust the old epilogue index');

const byId = new Map(D.chapters.map((chapter, index) => [chapter.id, index]));
assert.equal(byId.size, D.chapters.length, 'duplicate chapter id');
const endingIds = new Set(D.end.endings.map((ending) => ending.id));
for (const chapter of D.chapters) {
  if (chapter.next != null) assert(byId.has(chapter.next), `dangling next ${chapter.id} -> ${chapter.next}`);
  if (chapter.branch) assert(byId.has(chapter.after), `dangling after ${chapter.id} -> ${chapter.after}`);
  if (chapter.end) assert(endingIds.has(chapter.end), `dangling end ${chapter.id} -> ${chapter.end}`);
  for (const choice of chapter.choices || []) {
    for (const option of choice.options || []) {
      if (option.next != null) assert(byId.has(option.next), `dangling option next ${chapter.id} -> ${option.next}`);
      if (option.end) assert(endingIds.has(option.end), `dangling option end ${chapter.id} -> ${option.end}`);
    }
  }
}
const main = D.chapters.filter((chapter) => !chapter.branch);
const mainIndex = new Map(main.map((chapter, index) => [chapter.id, index]));
const targeted = new Set();
for (const chapter of D.chapters) {
  for (const choice of chapter.choices || []) {
    for (const option of choice.options || []) if (option.next != null) targeted.add(option.next);
  }
}
const branchesAfter = {};
for (const chapter of D.chapters) {
  if (!chapter.branch || targeted.has(chapter.id)) continue;
  (branchesAfter[chapter.after] ||= []).push(chapter);
}

const memo = new Map();
const visiting = new Set();
function continuation(chapterIndex) {
  const chapter = D.chapters[chapterIndex];
  if (chapter.end) return 0;
  let best = -Infinity;
  if (chapter.next != null && byId.has(chapter.next)) {
    best = Math.max(best, walk(byId.get(chapter.next), 0));
  } else if (!chapter.branch) {
    const next = main[mainIndex.get(chapter.id) + 1];
    if (next) best = Math.max(best, walk(byId.get(next.id), 0));
  } else if (mainIndex.has(chapter.after)) {
    const next = main[mainIndex.get(chapter.after) + 1];
    if (next) best = Math.max(best, walk(byId.get(next.id), 0));
  }
  if (!chapter.branch) {
    for (const branch of branchesAfter[chapter.id] || []) best = Math.max(best, walk(byId.get(branch.id), 0));
  }
  return best === -Infinity ? 0 : best;
}
function walk(chapterIndex, decision) {
  const key = `${chapterIndex}:${decision}`;
  if (memo.has(key)) return memo.get(key);
  if (visiting.has(key)) return 0;
  visiting.add(key);
  const chapter = D.chapters[chapterIndex];
  const choices = chapter.choices || [];
  let best = 0;
  if (decision >= choices.length) {
    best = continuation(chapterIndex);
  } else {
    for (const option of choices[decision].options || []) {
      let value = option.points || 0;
      if (option.end) {
        // terminal
      } else if (option.next != null && byId.has(option.next)) {
        value += walk(byId.get(option.next), 0);
      } else if (decision < choices.length - 1) {
        value += walk(chapterIndex, decision + 1);
      } else {
        value += continuation(chapterIndex);
      }
      best = Math.max(best, value);
    }
  }
  visiting.delete(key);
  memo.set(key, best);
  return best;
}

const ceiling = walk(0, 0);
assert.equal(ceiling, 104907, 'playable score ceiling changed; update rank regression');
assert.equal(D.end.maxScore, undefined, 'hardcoded maxScore must be removed');
const rankAt = (score, scale) => D.end.ranks.find((rank) => score / scale >= rank.minPct);
assert.equal(rankAt(ceiling, ceiling).name, 'Jaksa Agung: Karier Teladan', 'top rank must be reachable at the playable ceiling');
assert.notEqual(rankAt(ceiling, 135042).name, 'Jaksa Agung: Karier Teladan', 'raw option total must not be used as the rank scale');

const meja = D.chapters.find((chapter) => chapter.id === 119);
const mejaOptions = meja.choices.at(-1).options;
const stops = mejaOptions.filter((option) => option.finish);
assert.equal(stops.length, 2, 'both Meja Agung stop options must reach the epilogue');
for (const stop of stops) {
  assert.equal(stop.endingScale, 39032, 'stop option must use the original Meja Agung scale');
  assert.equal(stop.end, undefined, 'stop option must not jump straight to an ending');
  assert.equal(stop.next, undefined, 'stop option must not jump to another chapter');
}
assert.equal(mejaOptions.filter((option) => option.next === 1000).length, 1, 'only the world-file option opens Berkas Dunia');

const flags = new Set(['last_guardian', 'reform_institutionalized', 'sovereignty_defended', 'guardian_integrity']);
const pct = 39007 / stops[0].endingScale;
const ending = D.end.endings.find((item) => {
  if (item.early) return false;
  if (item.requiresFlag && !flags.has(item.requiresFlag)) return false;
  if (item.requiresFlags && !item.requiresFlags.every((flag) => flags.has(flag))) return false;
  if (item.requiresAnyFlag && !item.requiresAnyFlag.some((flag) => flags.has(flag))) return false;
  if (item.excludesFlag && flags.has(item.excludesFlag)) return false;
  if (item.excludesFlags && item.excludesFlags.some((flag) => flags.has(flag))) return false;
  if (item.minPct != null && pct < item.minPct) return false;
  if (item.maxPct != null && pct > item.maxPct) return false;
  if (item.minIntegrity != null && 100 < item.minIntegrity) return false;
  if (item.maxIntegrity != null && 100 > item.maxIntegrity) return false;
  return true;
});
assert.equal(ending.id, 'penjaga_keadilan');

const nineSeats = D.epilogue.beats.find((beat) => beat.text.includes('Sembilan kursi kosong'));
assert(nineSeats, 'nine-seat epilogue beat missing');
assert.equal(nineSeats.unless, 'ninth_seat');
assert(nineSeats.unlessAny.includes('eternal_guardian11'));

const finaleOptions = D.chapters.find((chapter) => chapter.id === 8119).choices[0].options;
const finaleFlags = new Set();
for (const option of finaleOptions) {
  const category = option.flags.find((flag) => /^saga9_final_/.test(flag));
  assert(category, `finale option ${option.end} has no specific flag`);
  finaleFlags.add(category);
  const ending = D.end.endings.find((item) => item.id === option.end);
  assert(ending, `finale ending missing: ${option.end}`);
  assert(ending.requiresFlags.includes(category), `ending ${option.end} does not require ${category}`);
}
assert(finaleFlags.size >= 2, 'finale options must use distinct outcome flags');

function allowed(beat, flags) {
  if (beat.requires && !flags.has(beat.requires)) return false;
  if (beat.requiresAll && !beat.requiresAll.every((flag) => flags.has(flag))) return false;
  if (beat.requiresAnyFlag && !beat.requiresAnyFlag.some((flag) => flags.has(flag))) return false;
  if (beat.unless && flags.has(beat.unless)) return false;
  if (beat.unlessAny && beat.unlessAny.some((flag) => flags.has(flag))) return false;
  return true;
}

const epiIds = D.epilogue.beats.map((beat) => beat.id);
assert(epiIds.every((id) => typeof id === 'string' && id.length > 0), 'every epilogue beat needs an id');
assert.equal(new Set(epiIds).size, epiIds.length, 'duplicate epilogue beat id');

function epilogueIndexById(id, flags) {
  return D.epilogue.beats.filter((beat) => allowed(beat, flags)).findIndex((beat) => beat.id === id);
}
function legacyEpilogueIndex(savedEpi, flags) {
  const visible = D.epilogue.beats.filter((beat) => allowed(beat, flags));
  if (!visible.length) return 0;
  const target = D.epilogue.beats[savedEpi];
  if (target) {
    const targetIndex = epilogueIndexById(target.id, flags);
    if (targetIndex >= 0) return targetIndex;
    for (let i = savedEpi + 1; i < D.epilogue.beats.length; i += 1) {
      const nextIndex = epilogueIndexById(D.epilogue.beats[i].id, flags);
      if (nextIndex >= 0) return nextIndex;
    }
  }
  return Math.min(savedEpi, visible.length - 1);
}

const baseFlags = ['saga2_final', 'saga3_final', 'saga4_final', 'saga5_final', 'saga6_final', 'saga7_final', 'saga8_final', 'saga9_final'];
const reformOnly = /jendela tetap terbuka|rapat tertutup|Dana desa datang lagi|Kursi dunia masih punya veto|Perang informasi tidak hilang|Koperasi kami belajar/i;
for (const option of finaleOptions) {
  const flags = new Set([...baseFlags, ...option.flags]);
  const category = option.flags.find((flag) => /^saga9_final_/.test(flag));
  const visibleFinale = D.epilogue.beats.filter((beat) => {
    if (!allowed(beat, flags)) return false;
    return (beat.requiresAnyFlag || []).some((flag) => flag.startsWith('saga9_final_'));
  });
  assert(visibleFinale.length > 0, `no Saga XI epilogue beats for ${option.end}`);
  for (const beat of visibleFinale) {
    assert(beat.requiresAnyFlag.some((flag) => flags.has(flag)), `beat not gated for ${option.end}: ${beat.text}`);
  }
  assert(visibleFinale.some((beat) => beat.requiresAnyFlag.includes(category)), `no category beat for ${option.end}`);
  if (category === 'saga9_final_abadi') {
    for (const beat of visibleFinale) assert.doesNotMatch(beat.text, reformOnly, `reform beat leaks into Penjaga Abadi: ${beat.text}`);
  }
}
const abadiFlags = new Set([...baseFlags, 'saga9_final_abadi', 'eternal_guardian11']);
const lastReformBeat = D.epilogue.beats.find((beat) => beat.text.includes('jendela tetap terbuka'));
assert(lastReformBeat, 'reform closing beat missing');
const legacyIndex = D.epilogue.beats.indexOf(lastReformBeat);
const mappedIndex = legacyEpilogueIndex(legacyIndex, abadiFlags);
const mappedBeat = D.epilogue.beats.filter((beat) => allowed(beat, abadiFlags))[mappedIndex];
assert(mappedBeat, 'legacy epilogue mapping returned no beat');
assert(mappedBeat.requiresAnyFlag?.includes('saga9_final_abadi'), `legacy index skipped the ending-specific epilogue: ${mappedBeat.text}`);
const visibleAbadi = D.epilogue.beats.filter((beat) => allowed(beat, abadiFlags));
assert.equal(legacyEpilogueIndex(9999, abadiFlags), visibleAbadi.length - 1, 'out-of-range epilogue index must clamp to the last visible beat');

for (const beat of D.epilogue.beats) {
  assert.notEqual(beat.requires, 'saga9_final', `generic saga9_final epilogue gate: ${beat.text}`);
  if (!/tidak ada kursi terakhir|tidak lagi ingin menjadi penjaga terakhir/.test(beat.text)) continue;
  assert(beat.unlessAny?.includes('eternal_guardian11'), `unguarded legacy beat: ${beat.text}`);
}

console.log(`Story checks passed: ceiling ${ceiling}, original finish ${ending.name}, finale and epilogue ids clean.`);
