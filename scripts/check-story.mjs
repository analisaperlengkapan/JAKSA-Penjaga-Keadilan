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

const byId = new Map(D.chapters.map((chapter, index) => [chapter.id, index]));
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

const meja = D.chapters.find((chapter) => chapter.id === 119);
const finish = meja.choices.at(-1).options.find((option) => option.finish);
assert(finish, 'Meja Agung finish route is missing');
assert.equal(finish.endingScale, 39032);
assert.equal(finish.end, undefined);

const flags = new Set(['last_guardian', 'reform_institutionalized', 'sovereignty_defended', 'guardian_integrity']);
const pct = 39007 / finish.endingScale;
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

const forbidden = /tidak ada kursi terakhir|Sembilan kursi kosong|tidak lagi ingin menjadi penjaga terakhir|lebih banyak orang yang tahu cara memeriksa|warga punya alat untuk memeriksa|Dewan Warisan bubar/i;
for (const beat of D.epilogue.beats.filter((item) => item.requires === 'saga9_final')) {
  assert.doesNotMatch(beat.text, forbidden);
}
for (const beat of D.epilogue.beats) {
  if (!/tidak ada kursi terakhir|tidak lagi ingin menjadi penjaga terakhir/.test(beat.text)) continue;
  assert(beat.unlessAny?.includes('eternal_guardian11'), `unguarded legacy beat: ${beat.text}`);
}

console.log(`Story checks passed: ceiling ${ceiling}, original finish ${ending.name}, epilogue gates clean.`);
