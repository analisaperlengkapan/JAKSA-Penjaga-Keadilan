/*
 * Pemeriksa teka-teki berlampiran.
 *
 * Setiap keputusan "??" punya pemecah di bawah ini. Pemecah membaca angka
 * langsung dari tabel yang dilihat pemain (js/vn-data.js), menghitung ulang
 * jawabannya, lalu memastikan jawaban itu tunggal dan sama dengan opsi
 * terbaik. Mengubah satu angka di naskah tanpa memperbarui jawabannya
 * akan menggagalkan pemeriksaan.
 */
const num = (s) => parseFloat(String(s).replace(/\./g, '').replace(',', '.').replace(/[^\d.-]/g, ''));
const clock = (s) => { const m = s.match(/(\d\d)\.(\d\d)/); return m[1] * 60 + +m[2]; };
const hhmm = (n) => { n = (n + 1440) % 1440; return `${String(Math.floor(n / 60)).padStart(2, '0')}.${String(n % 60).padStart(2, '0')}`; };
const only = (list, what) => { if (list.length !== 1) throw new Error(`${what}: ${list.length} jawaban (${JSON.stringify(list)}), seharusnya satu`); return list[0]; };
const subsets = (list) => list.reduce((acc, x) => acc.concat(acc.map((s) => [...s, x])), [[]]);
const permutations = (list) => list.length < 2 ? [list] : list.flatMap((x, i) => permutations([...list.slice(0, i), ...list.slice(i + 1)]).map((p) => [x, ...p]));
const MONTHS = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const dayOf = (s) => { const m = s.match(/(\d+) ([A-Z]\w+)/); return m ? MONTHS.indexOf(m[2]) * 31 + +m[1] : null; };
const joinList = (a) => a.length < 2 ? a.join('') : a.length === 2 ? a.join(' dan ') : `${a.slice(0, -1).join(', ')}, dan ${a[a.length - 1]}`;

// Setiap pemecah mengembalikan awalan opsi yang benar.
const SOLVERS = {
  1002: ({ rows, note }) => {
    const at = (r) => dayOf(r[1]) * 1440 + clock(r[2]);
    const basis = rows.find((r) => r[0].toLowerCase() === note.match(/dasarnya: "([^"]+)"/)[1]);
    if (!basis) throw new Error('dokumen dasar tidak ada di tabel');
    const early = rows.filter((r) => r !== basis && !/^Laporan polisi/.test(r[0]) && at(r) < at(basis));
    return only(early, 'dokumen yang mendahului dasarnya')[0].replace(/ motor$/, '');
  },
  1103: ({ rows, note }) => {
    const ratio = rows.map((r) => num(r[1]) / num(r[0]));
    if (ratio.some((x) => Math.abs(x - ratio[0]) > 1e-9)) throw new Error('perbandingan timbangan tidak tetap');
    return `${Math.round(num(note.match(/rawit (\d+) kg/)[1]) / ratio[0] * 100) / 100} kilogram`;
  },
  1307: ({ rows }) => {
    const at = dayOf(rows.find((r) => /^Berita acara penarikan/.test(r[0]))[1]);
    return only(rows.filter((r) => /fidusia|kuasa|peringatan/i.test(r[0]) && /^(Sertifikat|Surat)/.test(r[0]) && dayOf(r[1]) > at), 'surat yang belum ada pada hari penarikan')[0];
  },
  1402: ({ rows, note }) => {
    const from = dayOf(note.match(/operasi (\d+ Agustus)/)[1]);
    const to = dayOf(note.match(/sampai (\d+ Agustus)/)[1]);
    return `Laporan ${joinList(rows.filter((r) => dayOf(r[2]) >= from && dayOf(r[2]) <= to).map((r) => r[0]))}`;
  },
  1603: ({ rows, note }) => {
    const days = (s) => [...s.matchAll(/\d+ [A-Z]\w+/g)].map((m) => m[0]).sort().join();
    const late = days(note.match(/sampai pagi: ([^.]+)\./)[1]);
    return `${only(rows.filter((r) => days(r[2]) === late), 'wilayah')[1]}.`;
  },
  1407: ({ rows, note }) => {
    // Enam angka di tengah nomor induk: tanggal (+40 untuk perempuan), bulan, tahun.
    const plus = num(note.match(/tanggal di nomor induk ditambah (\d+)/)[1]);
    const fake = rows.filter(([, sex, born, six]) => {
      const [d, m, y] = born.split('-');
      return `${String(+d + (sex === 'P' ? plus : 0)).padStart(2, '0')}${m}${y.slice(2)}` !== six;
    }).map((r) => r[0]);
    return `${fake.slice(0, -1).join(', ')}, dan ${fake[fake.length - 1]}.`;
  },
  2202: ({ rows, note }) => {
    const outlets = [...note.matchAll(/(tambang rakyat|smelter|bengkel galangan) di km (\d+,\d)/g)].map((m) => ({ name: m[1], km: num(m[2]) }));
    const limit = num(note.match(/Baku mutu (\d+,\d+)/)[1]);
    const pts = rows.map((r) => ({ km: num(r[1].replace('km', '')), v: num(r[2]) }));
    const found = outlets.filter((o) => {
      const before = pts.filter((p) => p.km < o.km).pop();
      const after = pts.find((p) => p.km > o.km);
      return after.v > before.v && after.v > limit && before.v <= limit;
    });
    const hit = only(found, 'sumber kromium');
    return `${hit.name[0].toUpperCase()}${hit.name.slice(1)} di km ${String(hit.km).replace('.', ',')}`;
  },
  2504: ({ rows, note }, prompt) => {
    let t = clock(note.match(/pukul (\d\d\.\d\d)/)[1]);
    const stay = +note.match(/berhenti (\d+) menit/)[1];
    const at = clock(prompt.match(/pukul (\d\d\.\d\d)/)[1]);
    const hits = [];
    [...rows].sort((a, b) => num(a[1]) - num(b[1])).forEach((r) => {
      const arrive = t + num(r[2]);
      t = arrive + stay;
      if (at >= arrive && at <= t) hits.push(r[0]);
    });
    return `${only(hits, 'desa')}.`;
  },
  2602: ({ rows }) => {
    const count = (s, re) => num((s.match(re) || ['0'])[0]);
    const seats = rows.map((r) => ({ name: r[0], p: count(r[1], /\d+ (Wakil )?Ketua DPRD/), k: count(r[1], /\d+ ketua fraksi/), a: count(r[1], /\d+ anggota/), got: num(r[2]) }));
    const hits = [];
    for (let a = 1; a < 20; a += 1) for (let k = a + 1; k < 25; k += 1) for (let p = k + 1; p < 30; p += 1) {
      const short = seats.map((s) => ({ ...s, less: s.p * p + s.k * k + s.a * a - s.got })).filter((s) => s.less);
      const role = short.length === 1 && { [a]: 'Seorang anggota biasa dari', [k]: 'Ketua', [p]: 'Pimpinan DPRD dari' }[short[0].less];
      if (role) hits.push(`${role} Fraksi ${short[0].name}`);
    }
    return only(hits, 'orang yang tidak menerima');
  },
  3702: ({ rows, note }) => {
    const pure = num(note.match(/tepat ([\d.]+) gram/)[1].replace('.', ''));
    const sample = num(note.match(/contoh (\d+) gram/)[1]);
    const box = rows.map((r) => ({ name: r[0], n: num(r[1].match(/\d+/)[0]), w: num(r[2].match(/[\d.]+/)[0].replace('.', '')) }));
    // Berat satu paket utuh: angka yang muncul di kotak terbanyak.
    const each = box.map((b) => b.w / b.n);
    const whole = each.slice().sort((a, b) => each.filter((x) => x === b).length - each.filter((x) => x === a).length)[0];
    const hits = box.map((b) => ({ name: b.name, less: b.n * whole - b.w })).filter((b) => b.less && b.less !== sample)
      .map((b) => `Kotak ${b.name}, ${['', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam'][b.less / (whole - pure)]} paket`);
    return only(hits, 'kotak yang ditukar');
  },
  4306: ({ rows, note }) => {
    // Lunas = pajaknya sendiri ditambah denda sekian kali, dan perkaranya belum di pengadilan.
    const times = { dua: 2, tiga: 3, empat: 4 }[note.match(/denda (\w+) kali/)[1]] + 1;
    const money = (x) => num(x.match(/Rp([\d.,]+) miliar/)[1]);
    return only(rows.filter(([, tax, paid, stage]) => /^Penyidikan$/.test(stage)
      && Math.abs(money(paid) - money(tax) * times) < 1e-6).map((r) => r[0]), 'perusahaan yang lunas');
  },
  4503: ({ rows, note }) => {
    // Naskah: "dicetak 11 Februari: … nilainya Rp2.318 miliar"; donasi yang membeli selisihnya
    // jatuh di antara dua tanggal cetak dan besarnya tarif × yang dihilangkan.
    const drafts = [...note.matchAll(/dicetak (\d+) Februari: .*?nilainya Rp([\d.]+) miliar/g)]
      .map((m) => ({ day: num(m[1]), value: num(m[2]) }));
    const rate = num(note.match(/Tarifnya (\d+) persen/)[1]) / 100;
    const price = Math.round((drafts[0].value - drafts[1].value) * rate * 100) / 100;
    return only(rows.filter(([day, paid]) => {
      const d = num(day.match(/\d+/)[0]);
      return num(paid) === price && d > drafts[0].day && d < drafts[1].day;
    }).map(([day, paid]) => `${day}, ${paid}`), 'donasi yang membeli temuan');
  },
  6502: ({ rows, note }) => {
    // Semua jam agenda diubah ke WIB, lalu dibandingkan dengan jam pesan pada malam yang sama.
    const ahead = { WIB: 0 };
    [...note.matchAll(/([A-Z][\w ]+?)(?: dan ([A-Z][\w ]+?))? (satu|dua) jam lebih cepat/g)].forEach((m) =>
      [m[1], m[2]].filter(Boolean).forEach((city) => { ahead[city.trim()] = m[3] === 'satu' ? 60 : 120; }));
    const sent = 23 * 60 + 4;
    const night = (n) => (n < 12 * 60 ? n + 1440 : n); // lewat tengah malam masih malam yang sama
    return only(rows.filter(([, city, agenda]) => {
      const t = night(clock(agenda)) - (ahead[city] || 0);
      return /Lepas landas/.test(agenda) ? t < sent : t > sent;
    }).map(([year, city]) => `${year}, ${city}`), 'pesan yang tidak mungkin');
  },
  6504: ({ rows }) => {
    const people = rows.map((r) => r[1]);
    const says = rows.map(([, , text]) => {
      const named = people.filter((p) => text.includes(p));
      return (payer) => (/bukan/.test(text) ? !named.includes(payer) : named.includes(payer));
    });
    const fits = people.map((payer) => ({ payer, liars: says.map((f, i) => (f(payer) ? null : people[i])).filter(Boolean) }))
      .filter((x) => x.liars.length === 1);
    const { payer, liars } = only(fits, 'pembayar makan malam');
    return `${payer} yang membayar, dan ${liars[0]} yang berbohong`;
  },
  3103: ({ rows }) => {
    const net = {};
    rows.forEach(([from, to, v]) => { net[from] = (net[from] || 0) - num(v); net[to] = (net[to] || 0) + num(v); });
    const keep = only(Object.entries(net).filter(([, v]) => v > 0), 'rekening penyimpan');
    return `${keep[0]}. Rp${keep[1]} miliar`;
  },
  3305: ({ rows }) => {
    const lags = rows.filter((r) => /\d/.test(r[1])).map((r) => (clock(r[1]) - clock(r[2]) + 1440) % 1440);
    if (new Set(lags).size !== 1) throw new Error('selisih jam tidak tetap');
    const target = only(rows.filter((r) => !/\d/.test(r[1])), 'baris luntur');
    return `Pukul ${hhmm(clock(target[2]) + lags[0] - 60)}`;
  },
  3601: ({ rows }) => {
    const [ref, ...ships] = rows;
    const plate = (p) => new RegExp(`^${p.replace(/\?/g, '\\d')}$`);
    return `${only(ships.filter((s) => s[2] === ref[2] && plate(s[4]).test(ref[4])), 'kapal')[0]}.`;
  },
  3603: ({ rows }) => {
    const byName = {};
    rows.forEach((r) => (byName[r[1]] ||= []).push(r));
    const lots = new Set(rows.map((r) => r[0])).size;
    const hit = Object.entries(byName).filter(([, list]) => {
      const marks = new Set(list.map((r) => Math.round((num(r[3].split(',')[0]) / num(r[2]) - 1) * 1e5)));
      return list.length === lots && marks.size === 1 && list.every((r) => !/menang/.test(r[3]));
    });
    return `${only(hit, 'pendamping')[0]}.`;
  },
  3651: ({ rows, note }) => {
    const enc = (w) => [...w].reverse().map((c) => String.fromCharCode(c.charCodeAt(0) + 1)).join('');
    rows.slice(0, 2).forEach((r) => { if (enc(r[2]) !== r[0]) throw new Error(`contoh sandi ${r[0]} tidak cocok`); });
    const titles = [...note.matchAll(/\b(AS[A-Z]+)\b/g)].map((m) => m[1]);
    return `${only(titles.filter((t) => enc(t) === rows[2][0]), 'sandi')}.`;
  },
  4302: ({ rows }) => {
    const amount = (s) => num(s.split(', ')[1]);
    const ok = rows.filter((r) => dayOf(r[2]) != null && dayOf(r[3]) != null && dayOf(r[3]) >= dayOf(r[2]) && amount(r[3]) <= amount(r[2]));
    return `${joinList(ok.map((r) => r[0]))} Hanya`;
  },
  5103: ({ rows }) => {
    const sum = (re) => rows.filter((r) => re.test(r[0])).reduce((n, r) => n + num(r[1]), 0);
    const missing = sum(/^Saldo awal/) + sum(/^Masuk/) - sum(/^Keluar/) - sum(/^Saldo akhir/);
    const checks = rows.filter((r) => /^Cek/.test(r[0]));
    const hit = only(subsets(checks).filter((s) => s.reduce((n, r) => n + num(r[1]), 0) === missing), 'gabungan cek');
    return `${joinList(hit.map((r) => r[0].match(/C-\d/)[0]))}. Jumlahnya Rp${missing} miliar`;
  },
  5106: ({ rows }) => {
    const bad = rows.filter((r) => num(r[2]) + (num(r[3]) <= 6 ? 1 : 0) > num(r[4]) || num(r[5]) > 6);
    return only(bad, 'calon yang tidak bisa dilantik').slice(0, 2).join(', ').replace(/^/, 'Nomor ');
  },
  6307: ({ rows }) => {
    const gram = (s) => { const m = s.match(/(\d+) bungkus @ ([\d,]+) gram/); return Math.round(m[1] * num(m[2]) * 100) / 100; };
    return only(rows.filter((r) => gram(r[1]) > 1 || r[2] !== 'Tetap' || r[3] !== 'Tidak ada'), 'nama yang melanggar syarat')[0];
  },
  6404: () => {
    const next = (a, b) => Math.abs(a - b) === 1 || Math.abs(a - b) === 6;
    const seats = permutations([2, 3, 4, 5, 6, 7]).map(([hukum, sorin, arvena, uang, data, penenun]) => ({ hukum, sorin, arvena, uang, data, penenun }))
      .filter((s) => next(s.hukum, 1) && s.sorin === 2 * s.hukum && !next(s.arvena, s.sorin) &&
        next(s.uang, s.data) && next(s.uang, s.arvena) && s.data !== s.arvena);
    return `Kursi ${only(seats, 'susunan kursi').penenun},`;
  },
  7102: ({ rows }) => {
    const days = (s) => s === 'tidak ada' ? null : /pagi itu/.test(s) ? 0 : num(s);
    const odd = rows.filter((r) => r[1] !== 'Indonesia' && (days(r[2]) === null || days(r[2]) > num(r[3])));
    return `${only(odd, 'penumpang yang mustahil')[0]}.`;
  },
  7352: ({ rows }) => `${only(rows.filter((r) => r[1] === 'tidak ada' && r[2] === 'tidak ada' && r[3] === 'ada'), 'asal halaman')[0]}.`,
  7354: ({ rows, note }) => {
    // Malam dihitung mulai pukul 12.00 supaya 23.30 mendahului 01.15.
    const at = (s) => (clock(s) + 720) % 1440;
    const [born, dead] = [note.match(/([\d.]+) Kancing/)[1], note.match(/([\d.]+) Timbang/)[1]].map(at);
    const heard = rows.filter((r) => at(r[1]) <= born && (/belum/.test(r[2]) ? false : at(r[2]) > born && at(r[2]) < dead));
    return `${only(heard, 'pembawa sandi')[0]}.`;
  },
  7409: ({ rows }) => {
    const allowed = (r) => /Pencucian uang|Korupsi|Suap/.test(r[1]) && !/dibongkar/.test(r[2]) && !/rumah sakit/.test(r[3]);
    return `Map ${only(rows.filter(allowed), 'berkas yang boleh disidangkan')[0].toLowerCase()}.`;
  },
  7304: ({ title, rows }) => {
    const when = (s) => { const m = s.match(/Tahun (\d+) bulan (?:ke-)?(\d+)/); return m[1] * 12 + +m[2]; };
    const contract = when(title);
    const intent = /akan dinilai|nilai pembelinya|kriteria|siapkan skor/;
    return `${only(rows.filter((r) => when(r[2]) >= when(r[4]) && when(r[2]) < contract && intent.test(r[1])), 'dokumen')[0]}.`;
  },
  7403: ({ rows }) => {
    const items = ['P', 'U', 'M', 'D', 'S'];
    const yes = (rule, pack) => rule.split(' dan ').every((part) => {
      const letter = part.match(/\b([PUMDS])\b/)[1];
      return / tidak/.test(part) ? !pack.includes(letter) : pack.includes(letter);
    });
    if (rows.reduce((n, r) => n + num(r[1]), 0) !== 180) throw new Error('jumlah suara bukan 180');
    const packs = subsets(items).filter((s) => s.length === 3)
      .map((pack) => ({ pack, votes: rows.filter((r) => yes(r[2], pack)).reduce((n, r) => n + num(r[1]), 0) }))
      .filter((x) => x.votes >= 120);
    const hit = only(packs, 'paket usulan');
    if (hit.votes !== 127) throw new Error(`suara ${hit.votes}, narasi menyebut 127`);
    return `${joinList(hit.pack)}.`;
  }
};

export function checkPuzzles(D) {
  const problems = [];
  let count = 0;
  const seen = new Set();
  D.chapters.forEach((ch) => ch.choices.forEach((choice, di) => {
    if (!choice.exhibit) return;
    count += 1;
    const where = `teka-teki bab ${ch.id} keputusan ${di + 1}`;
    seen.add(String(ch.id));
    const solve = SOLVERS[ch.id];
    if (!solve) { problems.push(`${where}: belum punya pemecah di scripts/check-puzzles.mjs`); return; }
    try {
      const answer = solve(choice.exhibit, choice.prompt);
      const match = choice.options.filter((o) => o.label.startsWith(answer));
      const top = Math.max(...choice.options.map((o) => o.points));
      if (match.length !== 1) problems.push(`${where}: hasil hitungan "${answer}" cocok dengan ${match.length} opsi`);
      else if (match[0].points !== top) problems.push(`${where}: hasil hitungan "${answer}" bukan opsi terbaik`);
    } catch (err) {
      problems.push(`${where}: ${err.message}`);
    }
  }));
  Object.keys(SOLVERS).forEach((id) => { if (!seen.has(id)) problems.push(`pemecah teka-teki ${id} tidak punya bab`); });
  return { count, problems };
}
