// Maintenance script: collect YouTube candidate exercise-correction videos for
// every lesson chapter. Results are reviewed and encoded in exercise-videos.ts.
import fs from "node:fs";

const lessons = JSON.parse(fs.readFileSync("/tmp/lessons.json", "utf8"));
const AR_SUBJECTS = new Set(["ar", "philo", "histgeo", "islamique", "traduction"]);
const SCIENCE = new Set(["math", "pc", "svt"]);
const EX =
  /(exercice|exercices|corrig|correction|série|serie|sujet|examen|contrôle|controle|devoir|bac blanc|national|régional|regional|تمرين|تمارين|تصحيح|محلول|محلولة|حلول|امتحان|فرض|فروض|سلسلة|سلاسل|وطني|جهوي|بكالوريا|exercise|corrected|practice|test)/i;
const L1 =
  /(1\s*bac|1bac|1ère|1ere|premi[eè]re\s+bac|الأولى\s+باك|الأولى\s+بكالوريا|1\s+باك|اولى\s+باك|أولى\s+باك)/i;
const L2 =
  /(2\s*bac|2bac|2ème|2eme|deuxi[eè]me\s+bac|الثانية\s+باك|الثانية\s+بكالوريا|2\s+باك|ثانية\s+باك)/i;

const STOP = new Set(
  (
    "de la le les des du un une et en au aux pour par avec dans sur ce cette ces " +
    "1bac 2bac bac sm pc svt biof exercice exercices corrige corriges corrigé corrigés correction " +
    "serie série series cours resume résumé nationale national regional régional controle contrôle " +
    "devoir examen sujet maths math mathématiques mathematiques physique chimie sciences " +
    "الأولى الثانية الثالثة باك بكالوريا تمرين تمارين تصحيح محلول محلولة حلول امتحان فرض فروض سلسلة سلاسل " +
    "وطني جهوي درس شرح ملخص في من على عن إلى مع أو ال التي الذي هذا هذه"
  ).split(/\s+/)
);

function norm(s) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[ًٌٍَُِّْـ]/g, "");
}

function tokens(s) {
  return norm(s)
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .split(" ")
    .map((t) => t.replace(/^(ال|وال|بال|لل)/, ""))
    .filter((t) => t.length >= 3 && !STOP.has(t) && !/^\d+$/.test(t));
}

function hasArabic(s) {
  return /[\u0600-\u06FF]/.test(s);
}

function isArTitle(s) {
  const m = s.match(/[\u0600-\u06FF]/g) || [];
  return m.length >= 4;
}

async function searchYouTube(query, hl, gl) {
  const url =
    "https://www.youtube.com/results?search_query=" +
    encodeURIComponent(query) +
    `&hl=${hl}&gl=${gl}`;
  let lastErr;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, {
        headers: {
          "Accept-Language": hl === "ar" ? "ar-MA,ar;q=0.9,en;q=0.5" : "fr-FR,fr;q=0.9,en;q=0.5",
          "User-Agent":
            "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36",
        },
        signal: AbortSignal.timeout(30000),
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const html = await res.text();
      return parseYouTube(html);
    } catch (e) {
      lastErr = e;
      await new Promise((r) => setTimeout(r, 2500 * (attempt + 1)));
    }
  }
  throw lastErr;
}

function parseYouTube(html) {
  const m =
    html.match(/var ytInitialData = (\{.*?\});<\/script>/s) ||
    html.match(/ytInitialData"\]\s*=\s*(\{.*?\});/s);
  if (!m) return [];
  const data = JSON.parse(m[1]);
  const out = [];
  const seen = new Set();
  const walk = (o) => {
    if (!o || typeof o !== "object") return;
    if (o.videoRenderer) {
      const v = o.videoRenderer;
      const id = v.videoId;
      if (id && !seen.has(id)) {
        seen.add(id);
        out.push({
          id,
          title: (v.title?.runs || []).map((r) => r.text).join(""),
          channel: v.ownerText?.runs?.[0]?.text || "",
          duration: v.lengthText?.simpleText || "",
        });
      }
    }
    for (const k of Object.keys(o)) walk(o[k]);
  };
  walk(data);
  return out;
}

function shortTitle(s) {
  const t = s.replace(/^[^:–—-]{0,28}[:–—-]\s*/, "").trim();
  return t || s;
}

function buildQueries(lesson) {
  const level = lesson.levels[0] === "1bac" ? "1bac" : "2bac";
  const qs = [];
  if (SCIENCE.has(lesson.subject)) {
    qs.push({
      lang: "fr",
      q: `${lesson.titleFr} exercices corrigés ${level === "1bac" ? "1ère bac" : "2ème bac"}`,
      titleTokens: tokens(lesson.titleFr + " " + shortTitle(lesson.titleFr)),
    });
    qs.push({
      lang: "ar",
      q: `${lesson.titleAr} تمارين محلولة ${level === "1bac" ? "الأولى باك" : "الثانية باك"}`,
      titleTokens: tokens(lesson.titleAr),
    });
    if (level === "2bac") {
      qs.push({
        lang: "fr",
        q: `${shortTitle(lesson.titleFr)} exercice corrigé 2 bac`,
        titleTokens: tokens(lesson.titleFr + " " + shortTitle(lesson.titleFr)),
      });
    }
    return qs;
  }
  if (lesson.subject === "en") {
    qs.push({
      lang: "en",
      q: `${lesson.titleFr} exercises correction 2 bac`,
      titleTokens: tokens(lesson.titleFr),
    });
    qs.push({
      lang: "en",
      q: `${shortTitle(lesson.titleFr)} 2 bac english exercises`,
      titleTokens: tokens(lesson.titleFr),
    });
    return qs;
  }
  if (AR_SUBJECTS.has(lesson.subject)) {
    const lv = level === "1bac" ? "الأولى باك" : "الثانية باك";
    const base = shortTitle(lesson.titleAr);
    qs.push({
      lang: "ar",
      q: `${base} تصحيح تمارين ${lv}`,
      titleTokens: tokens(lesson.titleAr + " " + base),
    });
    qs.push({
      lang: "ar",
      q: `${base} امتحان مصحح ${lv}`,
      titleTokens: tokens(lesson.titleAr + " " + base),
    });
    return qs;
  }
  // French-only subjects: fr, eco, gestion, si
  const lv = level === "1bac" ? "1ère bac" : "2ème bac";
  const base = shortTitle(lesson.titleFr);
  qs.push({
    lang: "fr",
    q: `${base} exercices corrigés ${lv}`,
    titleTokens: tokens(lesson.titleFr + " " + base),
  });
  qs.push({
    lang: "fr",
    q: `${base} correction examen ${lv}`,
    titleTokens: tokens(lesson.titleFr + " " + base),
  });
  return qs;
}

function scoreCandidate(c, lesson, q, wantedLang) {
  const level = lesson.levels[0] === "1bac" ? "1bac" : "2bac";
  const title = c.title || "";
  const nt = norm(title);
  if (wantedLang === "ar" && !isArTitle(title)) return -1;
  if (wantedLang === "fr" && !hasArabic(title) && (isArTitle(title) || !/[A-Za-z]/.test(title)))
    return -1;
  if (wantedLang === "en" && !/[A-Za-z]/.test(title)) return -1;
  if (!EX.test(title)) return -1;
  if (level === "1bac" && L2.test(title) && !L1.test(title)) return -1;
  if (level === "2bac" && L1.test(title) && !L2.test(title)) return -1;
  const rtokens = new Set(tokens(title));
  let matched = 0;
  for (const t of q.titleTokens) {
    if (rtokens.has(t) || nt.includes(t)) matched++;
  }
  if (matched === 0) return -1;
  let score = matched * 10;
  const full = norm(shortTitle(wantedLang === "ar" ? lesson.titleAr : lesson.titleFr));
  if (full.length > 4 && nt.includes(full)) score += 20;
  if (level === "1bac" ? L1.test(title) : L2.test(title)) score += 6;
  if (c.duration && /^\d+:\d+/.test(c.duration)) score += 1;
  if (/cours/i.test(title) && !/exercice|corrig|تمرين|تصحيح/i.test(title)) score -= 5;
  return score;
}

const raw = {};
const selected = {};
const log = (...a) => fs.appendFileSync("/tmp/collect.log", a.join(" ") + "\n");

async function processLesson(lesson, index) {
  const queries = buildQueries(lesson);
  const level = lesson.levels[0] === "1bac" ? "1bac" : "2bac";
  const all = [];
  for (const q of queries) {
    try {
      const res = await searchYouTube(
        q.q,
        q.lang === "ar" ? "ar" : "fr",
        "MA"
      );
      raw[lesson.slug] = raw[lesson.slug] || [];
      raw[lesson.slug].push({ query: q.q, lang: q.lang, results: res });
      for (const r of res) {
        const sc = scoreCandidate(r, lesson, q, q.lang);
        if (sc > 0) {
          all.push({ ...r, lang: q.lang, score: sc, query: q.q });
        }
      }
    } catch (e) {
      log("ERR", lesson.slug, q.q, String(e));
    }
    await new Promise((r) => setTimeout(r, 900));
  }
  // Dedupe by id, keep best score.
  const byId = new Map();
  for (const c of all) {
    if (!byId.has(c.id) || byId.get(c.id).score < c.score) byId.set(c.id, c);
  }
  const sorted = [...byId.values()].sort((a, b) => b.score - a.score);
  let picks = [];
  if (SCIENCE.has(lesson.subject)) {
    const fr = sorted.filter((c) => c.lang === "fr");
    const ar = sorted.filter((c) => c.lang === "ar");
    // 2 FR + 1 AR when available, otherwise 2 in one language.
    picks = [...fr.slice(0, 2), ...ar.slice(0, 1)];
    if (picks.length < 2) picks = sorted.slice(0, 3);
    // keep unique
    const seen = new Set();
    picks = picks.filter((p) => (seen.has(p.id) ? false : (seen.add(p.id), true)));
  } else {
    picks = sorted.slice(0, 3);
  }
  selected[lesson.slug] = {
    slug: lesson.slug,
    subject: lesson.subject,
    levels: lesson.levels,
    picks: picks.map((p) => ({
      id: p.id,
      title: p.title,
      channel: p.channel,
      duration: p.duration,
      lang: p.lang,
      score: p.score,
      query: p.query,
    })),
    candidateCount: sorted.length,
    topCandidates: sorted.slice(0, 6).map((p) => ({
      id: p.id,
      title: p.title,
      channel: p.channel,
      duration: p.duration,
      lang: p.lang,
      score: p.score,
    })),
  };
  log(
    `${index + 1}/${lessons.length}`,
    lesson.slug,
    "picks=" + picks.length,
    "cands=" + sorted.length
  );
}

async function main() {
  const missing = process.argv.includes("--missing");
  if (missing) {
    fs.writeFileSync(
      "/tmp/collect-missing.log",
      ""
    );
    const prev = JSON.parse(fs.readFileSync("/tmp/videos-selected.json", "utf8"));
    Object.assign(selected, prev);
    const todo = lessons.filter((l) => (prev[l.slug]?.picks?.length ?? 0) < 2);
    console.log("missing lessons:", todo.length);
    for (let i = 0; i < todo.length; i++) {
      await processLesson(todo[i], i);
      fs.writeFileSync("/tmp/videos-selected.json", JSON.stringify(selected, null, 1));
    }
    log("DONE");
    return;
  }
  fs.writeFileSync("/tmp/collect.log", "");
  for (let i = 0; i < lessons.length; i++) {
    await processLesson(lessons[i], i);
    if (i % 5 === 0) {
      fs.writeFileSync("/tmp/videos-raw.json", JSON.stringify(raw, null, 1));
      fs.writeFileSync("/tmp/videos-selected.json", JSON.stringify(selected, null, 1));
    }
  }
  fs.writeFileSync("/tmp/videos-raw.json", JSON.stringify(raw, null, 1));
  fs.writeFileSync("/tmp/videos-selected.json", JSON.stringify(selected, null, 1));
  log("DONE");
}

main().catch((e) => {
  log("FATAL", String(e));
  process.exit(1);
});
