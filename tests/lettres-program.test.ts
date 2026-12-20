import { test } from "node:test";
import assert from "node:assert/strict";
import { lessonsFor, examsFor, vaultCardsFor, lessonAllowedForProfile, findLesson } from "../lib/content/index";
import { TRACK_COEFFICIENTS, EXAM_SPLIT } from "../lib/content/curriculum";
import type { Profile } from "../lib/types";

const lettres1: Profile = { level: "1bac", track: "lettres", name: "t", onboarded: true };
const lettres2: Profile = { level: "2bac", track: "lettres", name: "t", onboarded: true };

test("Lettres coefficients match the official regional and national subjects", () => {
  const tc = TRACK_COEFFICIENTS.find((t) => t.track === "lettres")!;
  assert.deepEqual(
    tc.regional.map((r) => [r.subject, r.coeff]),
    [
      ["fr", 4],
      ["histgeo", 3],
      ["islamique", 2],
      ["math", 1],
    ]
  );
  assert.deepEqual(
    tc.national.map((r) => [r.subject, r.coeff]),
    [
      ["ar", 4],
      ["philo", 3],
      ["histgeo", 3],
      ["en", 4],
    ]
  );
});

test("regional banner states the 1ère Bac programme", () => {
  assert.equal(EXAM_SPLIT.regional.fr, "Examen Régional — Programme officiel de la 1ère année du Baccalauréat");
  assert.match(EXAM_SPLIT.regional.ar, /الأولى باك/);
});

test("1ère Bac Lettres has no philosophy or Arabic-subject content", () => {
  const subjects = new Set(lessonsFor(lettres1).map((l) => l.subject));
  assert.equal(subjects.has("philo"), false);
  assert.equal(subjects.has("ar"), false);
  assert.deepEqual([...subjects].sort(), ["fr", "histgeo", "islamique", "math"]);

  const examSubjects = new Set(examsFor(lettres1).map((e) => e.subject));
  assert.equal(examSubjects.has("philo"), false);
  assert.equal(examSubjects.has("ar"), false);

  const vaultPhilo = vaultCardsFor(lettres1).filter((c) => c.topic === "philo");
  assert.equal(vaultPhilo.length, 0);
});

test("2ème Bac Lettres national subjects are present with lessons", () => {
  const subjects = new Set(lessonsFor(lettres2).map((l) => l.subject));
  for (const s of ["ar", "philo", "histgeo", "en"] as const) {
    assert.equal(subjects.has(s), true, `missing national subject ${s}`);
  }
  const slugs = new Set(lessonsFor(lettres2).map((l) => l.slug));
  for (const slug of [
    "lsh-adab-ihya-namudaj",
    "lsh-adab-sual-dhat",
    "lsh-adab-taksir-bunya",
    "lsh-adab-tajdid-ruya",
    "lsh-adab-qissa-qasira",
    "lsh-adab-masrahiyya",
    "lsh-adab-manhaj-ijtimai-binyawi",
    "lsh-adab-muallafat-zahirat-shiir-hadith",
    "lsh-adab-muallafat-liss-walkilab",
  ]) {
    assert.equal(slugs.has(slug), true, `missing 2BAC Arabic split card ${slug}`);
  }
  assert.equal(slugs.has("lsh-adab-muallafat"), false);
  assert.equal(slugs.has("lsh-adab-sual-dhat-taksir"), false);
  assert.equal(slugs.has("lsh-adab-qissa-masrah-manhaj"), false);
});

test("1ère Bac Islamic exam uses Sourate Youssef, not Yassine", () => {
  const exam = examsFor(lettres1).find((e) => e.id === "islamique-regional-bacblanc")!;
  const text = exam.titleAr + exam.questions.map((q) => q.prompt + q.solution).join("\n");
  assert.match(text, /يوسف/);
  assert.doesNotMatch(text, /يس/);
});

test("strict Lettres sets hide every other subject", () => {
  const libre: Profile = { level: "2bac", track: "lettres", name: "t", onboarded: true, bacLibre: true };
  const national = [...new Set(lessonsFor(lettres2).map((l) => l.subject))].sort();
  assert.deepEqual(national, ["ar", "en", "histgeo", "philo"]);

  const libreSubjects = [...new Set(lessonsFor(libre).map((l) => l.subject))].sort();
  assert.deepEqual(libreSubjects, ["ar", "en", "fr", "histgeo", "islamique", "math", "philo"]);

  const nationalExams = [...new Set(examsFor(lettres2).map((e) => e.subject))].sort();
  assert.deepEqual(nationalExams, ["ar", "en", "histgeo", "philo"]);

  const nationalVault: string[] = [...new Set(vaultCardsFor(lettres2).map((c) => c.topic))].sort();
  for (const s of ["ar", "philo", "histgeo", "en"]) assert.equal(nationalVault.includes(s), true);
  assert.equal(nationalVault.includes("fr"), false);
  assert.equal(nationalVault.includes("islamique"), false);
  assert.equal(nationalVault.includes("math"), false);
  assert.equal(nationalVault.includes("traduction"), false);
});

test("AlloSchool-verified track rules", () => {
  const pc2: Profile = { level: "2bac", track: "pc", name: "t", onboarded: true };
  const svt2: Profile = { level: "2bac", track: "svt", name: "t", onboarded: true };
  const sm2: Profile = { level: "2bac", track: "sm", name: "t", onboarded: true };
  const eco2: Profile = { level: "2bac", track: "eco", name: "t", onboarded: true };

  // 1ère Bac Lettres Régional: French split into 4 standalone literature/language cards + argumentatif.
  const frSlugs = lessonsFor(lettres1).filter((l) => l.subject === "fr").map((l) => l.slug);
  for (const slug of ["fr-1bac-boite-a-merveilles", "fr-1bac-antigone", "fr-1bac-dernier-jour", "fr-1bac-langue", "fr-argumentatif-1bac"]) {
    assert.equal(frSlugs.includes(slug), true, `missing 1BAC French card ${slug}`);
  }
  assert.equal(frSlugs.includes("fr-1bac-oeuvres"), false, "old French mega-card must be gone");
  const frLessons = lessonsFor(lettres1).filter((l) => l.subject === "fr");
  const frText = frLessons.map((l) => [l.title.fr, ...l.chunks.map((c) => c.title + " " + c.body)].join(" ")).join(" | ");
  assert.match(frText, /La Boîte à Merveilles/);
  assert.match(frText, /Antigone/);
  assert.match(frText, /Le Dernier Jour d'un Condamné/);
  assert.match(frText, /figures de style/i);

  // 1ère Bac Lettres Régional: Islamic = 6 standalone cards (Sourate Youssef + the 5 مداخل).
  const islLessons = lessonsFor(lettres1).filter((l) => l.subject === "islamique");
  assert.deepEqual(
    islLessons.map((l) => l.slug).sort(),
    ["islamique-1bac-yassine", "islamique-1bac-tazkiya", "islamique-1bac-iqtida", "islamique-1bac-istijaba", "islamique-1bac-qist", "islamique-1bac-hikma"].sort(),
  );
  const islText = islLessons.map((l) => [l.title.ar, ...l.chunks.map((c) => c.title + " " + c.body)].join(" ")).join(" | ");
  assert.match(islText, /سورة يوسف/);
  for (const m of ["التزكية", "الاقتداء", "الاستجابة", "القسط", "الحكمة"]) {
    assert.match(islText, new RegExp(m));
  }
  assert.doesNotMatch(islText, /سورة يس/);

  // 2ème Bac PC vs SVT: main-science chapters and exams do not cross.
  const pcLessonSlugs = new Set(lessonsFor(pc2).map((l) => l.slug));
  const svtLessonSlugs = new Set(lessonsFor(svt2).map((l) => l.slug));
  assert.equal(svtLessonSlugs.has("pc-modulation-amplitude"), false);
  assert.equal(svtLessonSlugs.has("pc-chute-frottements-champs"), false);
  assert.equal(pcLessonSlugs.has("svt-genetique-pop"), false);
  assert.equal(pcLessonSlugs.has("svt-immunologie"), false);
  assert.equal(examsFor(svt2).some((e) => e.subject === "pc"), false);
  assert.equal(examsFor(pc2).some((e) => e.subject === "svt"), false);
  // SM has its own PC exams and no SVT exams.
  assert.equal(examsFor(sm2).some((e) => e.subject === "pc"), true);
  assert.equal(examsFor(sm2).some((e) => e.subject === "svt"), false);
  assert.equal(lessonsFor(sm2).some((l) => l.subject === "svt"), false);

  // Économie/Gestion lessons carry no Arabic chunk translation (French only).
  for (const l of lessonsFor(eco2)) {
    if (l.subject === "eco" || l.subject === "gestion") {
      assert.equal(l.chunks.every((c) => !c.ar), true, l.slug);
    }
  }
});

test("1ère Bac Sciences Expérimentales: Régional subjects + 1BAC Contrôle Continu chapters, no philo", () => {
  const p1: Profile = { level: "1bac", track: "sciExp", name: "t", onboarded: true };
  const subjects = new Set(lessonsFor(p1).map((l) => l.subject));
  for (const s of ["fr", "ar", "histgeo", "islamique", "math", "pc", "svt"] as const) {
    assert.equal(subjects.has(s), true, `missing subject ${s}`);
  }
  assert.equal(subjects.has("philo"), false);
  const cc = lessonsFor(p1).filter((l) => l.examTag === "Contrôle Continu");
  const ccSubjects = new Set(cc.map((l) => l.subject));
  // 1BAC Arabic is the single strong ar-1bac-regional Régional lesson;
  // the weak ar-lesson-1..9 stubs were removed (see dedupe test below).
  assert.deepEqual([...ccSubjects].sort(), ["math", "pc", "svt"]);
  const titles = cc.map((l) => l.title.fr).join(" | ");
  assert.match(titles, /Logique/);
  assert.match(titles, /Rotation/);
  assert.match(titles, /Chimie organique/);
  assert.match(titles, /géologiques/i);
  assert.match(titles, /matière organique/i);
  assert.match(titles, /hormonale/i);
  // No philosophy in exams or vault at 1BAC either.
  assert.equal(new Set(examsFor(p1).map((e) => e.subject)).has("philo"), false);
  assert.equal(vaultCardsFor(p1).some((c) => c.topic === "philo"), false);
});

test("1ère Bac SM has Dénombrement; sciExp does not", () => {
  const sm: Profile = { level: "1bac", track: "sm", name: "t", onboarded: true };
  const sci: Profile = { level: "1bac", track: "sciExp", name: "t", onboarded: true };
  const has = (p: Profile) => lessonsFor(p).some((l) => l.slug === "math-cc-denombrement");
  assert.equal(has(sm), true);
  assert.equal(has(sci), false);
});

test("1ère Bac Éco/Gestion: 4 Régional subjects + Math, Économie Générale, Comptabilité (Contrôle Continu)", () => {
  const p1: Profile = { level: "1bac", track: "eco", name: "t", onboarded: true };
  const subjects = new Set(lessonsFor(p1).map((l) => l.subject));
  for (const s of ["fr", "ar", "histgeo", "islamique", "math", "eco", "gestion"] as const) {
    assert.equal(subjects.has(s), true, `missing subject ${s}`);
  }
  assert.equal(subjects.has("philo"), false);
  const ccSlugs = lessonsFor(p1).filter((l) => l.examTag === "Contrôle Continu").map((l) => l.slug);
  assert.ok(ccSlugs.includes("eco-1bac-generale"));
  assert.ok(ccSlugs.includes("gestion-1bac-comptabilite"));
});

test("1ère Bac vault: no Bac Libre cards, no untagged cards, lettres stays strict", () => {
  const all1bac: Profile[] = [
    { level: "1bac", track: "sciExp", name: "t", onboarded: true },
    { level: "1bac", track: "sm", name: "t", onboarded: true },
    { level: "1bac", track: "eco", name: "t", onboarded: true },
    { level: "1bac", track: "lettres", name: "t", onboarded: true },
  ];
  for (const p of all1bac) {
    const cards = vaultCardsFor(p);
    assert.equal(cards.some((c) => c.id.startsWith("baclibre-")), false, `baclibre leak for ${p.track}`);
    assert.equal(cards.some((c) => c.id === "fr-baclibre-oeuvres"), false);
    assert.equal(cards.some((c) => c.id === "fr-traduction"), false);
    assert.equal(cards.every((c) => c.levels && c.levels.includes("1bac")), true);
    assert.equal(cards.some((c) => c.topic === "philo"), false);
  }
  // Lettres 1BAC vault topics stay within the regional set.
  const topics = [...new Set(vaultCardsFor(all1bac[3]).map((c) => c.topic))].sort();
  assert.deepEqual(topics, ["fr", "histgeo", "islamique", "math"]);
});

test("1ère Bac vault keeps core regional cards for sciences and éco", () => {
  const sci: Profile = { level: "1bac", track: "sciExp", name: "t", onboarded: true };
  const sciTopics = new Set(vaultCardsFor(sci).map((c) => c.topic));
  for (const s of ["fr", "histgeo", "islamique", "math", "pc", "svt"] as const) assert.equal(sciTopics.has(s), true);
  const eco: Profile = { level: "1bac", track: "eco", name: "t", onboarded: true };
  const ecoTopics = new Set(vaultCardsFor(eco).map((c) => c.topic));
  for (const s of ["fr", "histgeo", "islamique", "math", "eco", "gestion"] as const) assert.equal(ecoTopics.has(s), true);
  assert.equal(ecoTopics.has("pc"), false);
  assert.equal(sciTopics.has("eco"), false);
});

test("1ère Bac: off-programme lessons hidden, stats kept, no SVT genetics vault", () => {
  const hidden = ["svt-cellule", "svt-reproduction", "pc-force-equilibre"];
  const all1bac: Profile[] = [
    { level: "1bac", track: "sciExp", name: "t", onboarded: true },
    { level: "1bac", track: "sm", name: "t", onboarded: true },
    { level: "1bac", track: "eco", name: "t", onboarded: true },
    { level: "1bac", track: "lettres", name: "t", onboarded: true },
  ];
  for (const p of all1bac) {
    const slugs = new Set(lessonsFor(p).map((l) => l.slug));
    for (const s of hidden) assert.equal(slugs.has(s), false, `${s} visible for ${p.track}`);
    if (p.track === "eco" || p.track === "lettres") {
      assert.equal(slugs.has("math-statistiques"), true, `math-statistiques missing for ${p.track}`);
    }
  }
  const sci: Profile = { level: "1bac", track: "sciExp", name: "t", onboarded: true };
  const sciSlugs = new Set(lessonsFor(sci).map((l) => l.slug));
  for (const s of ["svt-cc-geologie-externe", "svt-cc-matiere-organique", "svt-cc-hormonale", "svt-cc-nerveuse"]) {
    assert.equal(sciSlugs.has(s), true, `missing official SVT unit ${s}`);
  }
  assert.equal(sciSlugs.has("svt-cc-communications"), false, "old combined SVT card must be gone");
  const vaultIds = new Set(vaultCardsFor(sci).map((c) => c.id));
  for (const id of ["svt-1bac-genetique", "svt-1bac-meiose", "svt-1bac-cycle-developpement"]) {
    assert.equal(vaultIds.has(id), false, `off-programme ${id} in 1BAC vault`);
  }
  for (const id of ["svt-1bac-ecologie", "svt-1bac-production", "svt-1bac-hormones"]) {
    assert.equal(vaultIds.has(id), true, `missing ${id}`);
  }
  // PC optics/circuits/images are in the official 1BAC PC programme.
  for (const id of ["pc-1bac-optique", "pc-1bac-circuits", "pc-1bac-images"]) {
    assert.equal(vaultIds.has(id), true, `missing official ${id}`);
  }
});

test("vault French method cards restored with programme levels", () => {
  const lettres1P: Profile = { level: "1bac", track: "lettres", name: "t", onboarded: true };
  const fr1 = new Set(vaultCardsFor(lettres1P).map((c) => c.id));
  for (const id of ["fr-regional-comprehension", "fr-regional-production", "fr-regional-langue", "fr-figures", "fr-connecteurs", "fr-argumentation"]) {
    assert.equal(fr1.has(id), true, `missing ${id} for Lettres 1BAC`);
  }
  for (const id of ["fr-traduction-methode", "fr-traduction-pratique"]) {
    assert.equal(fr1.has(id), false, `${id} must stay hidden at 1BAC`);
  }
  const lettres2P: Profile = { level: "2bac", track: "lettres", name: "t", onboarded: true };
  const fr2 = new Set(vaultCardsFor(lettres2P).map((c) => c.id));
  for (const id of ["fr-commentaire", "fr-dissertation", "fr-resume", "fr-traduction-methode"]) {
    assert.equal(fr2.has(id), false, `${id} must stay hidden for Lettres 2BAC`);
  }
  const sci2: Profile = { level: "2bac", track: "pc", name: "t", onboarded: true };
  const sciFr = new Set(vaultCardsFor(sci2).map((c) => c.id));
  for (const id of ["fr-commentaire", "fr-dissertation", "fr-resume"]) {
    assert.equal(sciFr.has(id), true, `missing ${id} for 2BAC sciences`);
  }
  const sci1: Profile = { level: "1bac", track: "sciExp", name: "t", onboarded: true };
  const sci1Fr = new Set(vaultCardsFor(sci1).map((c) => c.id));
  for (const id of ["fr-figures", "fr-connecteurs", "fr-argumentation", "fr-regional-comprehension"]) {
    assert.equal(sci1Fr.has(id), true, `missing ${id} for 1BAC sciences`);
  }
});

test("direct URL gate: off-programme and foreign lessons blocked for the profile", () => {
  const sci1: Profile = { level: "1bac", track: "sciExp", name: "t", onboarded: true };
  for (const slug of ["svt-cellule", "svt-reproduction", "pc-force-equilibre"]) {
    const lesson = findLesson(slug)!;
    assert.equal(lessonAllowedForProfile(lesson, sci1), false, `${slug} must be blocked at 1BAC`);
  }
  // An on-programme 1BAC lesson still passes.
  assert.equal(lessonAllowedForProfile(findLesson("pc-mole")!, sci1), true);
  // Lettres 1BAC cannot open a physics lesson or an off-programme SVT lesson.
  assert.equal(lessonAllowedForProfile(findLesson("pc-force-equilibre")!, lettres1), false);
  assert.equal(lessonAllowedForProfile(findLesson("svt-reproduction")!, lettres1), false);
  // A 2BAC science profile can open them (they are not hidden at 2BAC by this rule;
  // track/level rules still apply).
  const pc2: Profile = { level: "2bac", track: "pc", name: "t", onboarded: true };
  assert.equal(lessonAllowedForProfile(findLesson("pc-force-equilibre")!, pc2), false); // 1bac-tagged
  // No profile: gate is open (public visitors, SEO pre-render).
  assert.equal(lessonAllowedForProfile(findLesson("svt-cellule")!, null), true);
});

test("flashcards deck is restricted by level", async () => {
  const { deckCardsFor, FLASHCARDS } = await import("../lib/content/index");
  const eco1: Profile = { level: "1bac", track: "eco", name: "t", onboarded: true };
  const ecoDeck = deckCardsFor(eco1).map((f) => f.id);
  assert.equal(ecoDeck.includes("eco-croissance"), false);
  assert.equal(ecoDeck.includes("eco-politique-budgetaire"), false);
  assert.equal(ecoDeck.includes("eco-politique-monetaire"), false);
  assert.equal(ecoDeck.includes("gestion-seuil"), false);
  assert.equal(ecoDeck.includes("gestion-amortissement"), false);
  assert.equal(ecoDeck.includes("gestion-organisation"), false);
  assert.equal(ecoDeck.includes("gestion-droit"), false);
  assert.equal(ecoDeck.includes("eco-pib"), true);
  assert.equal(ecoDeck.includes("gestion-bilan"), true);
  assert.equal(ecoDeck.includes("islamique-yasin"), false);
  const sci1: Profile = { level: "1bac", track: "sciExp", name: "t", onboarded: true };
  const sciDeck = deckCardsFor(sci1).map((f) => f.id);
  assert.equal(sciDeck.includes("islamique-yasin"), false);
  assert.equal(sciDeck.includes("fr-baclibre-oeuvres"), false);
  assert.equal(sciDeck.includes("fr-baclibre-traduction"), false);
  assert.equal(sciDeck.includes("fr-traduction-methode"), false);
  assert.equal(sciDeck.includes("math-integrale"), false);
  assert.equal(sciDeck.includes("si-analyse"), false);
  assert.equal(sciDeck.includes("fr-boite-merveilles"), true);
  const pc2: Profile = { level: "2bac", track: "pc", name: "t", onboarded: true };
  const pcDeck = deckCardsFor(pc2).map((f) => f.id);
  assert.equal(pcDeck.includes("math-integrale"), true);
  assert.equal(pcDeck.includes("islamique-yasin"), true);
  assert.equal(pcDeck.includes("fr-baclibre-oeuvres"), true);
  // No deck card is left untagged except the null-profile fallback list.
  assert.equal(FLASHCARDS.every((f) => Array.isArray(f.levels) && f.levels.length > 0), true);
});

test("removed lessons are gone and Arabic split into 6 regional cards", () => {
  const removed = [
    "islamique-lesson-21",
    "islamique-lesson-24",
    "ar-1bac-regional",
    ...Array.from({ length: 9 }, (_, i) => `ar-lesson-${i + 1}`),
  ];
  const profiles: Profile[] = [
    { level: "1bac", track: "sciExp", name: "t", onboarded: true },
    { level: "1bac", track: "eco", name: "t", onboarded: true },
    { level: "1bac", track: "sm", name: "t", onboarded: true },
    { level: "1bac", track: "lettres", name: "t", onboarded: true },
    { level: "2bac", track: "pc", name: "t", onboarded: true },
    { level: "2bac", track: "lettres", name: "t", onboarded: true },
    { level: "2bac", track: "lettres", name: "t", onboarded: true, bacLibre: true },
  ];
  for (const slug of removed) {
    // Nobody can open them by direct link: the slug no longer exists.
    assert.equal(findLesson(slug), undefined, `${slug} must be fully removed`);
    for (const p of profiles) {
      assert.equal(lessonsFor(p).some((l) => l.slug === slug), false, `${slug} visible for ${p.level}/${p.track}`);
    }
  }
  // The 6 standalone 1BAC Arabic cards stay, for 1BAC science/éco/SM only.
  const arSlugs = [
    "ar-1bac-khitab", "ar-1bac-qadaya", "ar-1bac-mafahim",
    "ar-1bac-qiyam-shiir", "ar-1bac-ulum-lugha", "ar-1bac-taabir",
  ];
  for (const slug of arSlugs) {
    const regional = findLesson(slug)!;
    assert.ok(regional, `${slug} missing`);
    assert.deepEqual(regional.levels, ["1bac"], `${slug} levels`);
    assert.equal(regional.tracks.includes("lettres"), false, `${slug} tracks must exclude lettres`);
    assert.equal(regional.examTag, "Régional", `${slug} examTag`);
    assert.ok(regional.chunks.length >= 3, `${slug} needs >=3 chunks`);
    for (const p of profiles) {
      const visible = lessonsFor(p).some((l) => l.slug === slug);
      const expected = p.level === "1bac" && ["sciExp", "eco", "sm"].includes(p.track);
      assert.equal(visible, expected, `${slug} for ${p.level}/${p.track}`);
      assert.equal(lessonAllowedForProfile(regional, p), expected, `${slug} gate ${p.level}/${p.track}`);
    }
  }
  // Correct neighbours stay.
  assert.ok(findLesson("islamique-lesson-22"));
  const pc2: Profile = { level: "2bac", track: "pc", name: "t", onboarded: true };
  assert.equal(lessonsFor(pc2).some((l) => l.slug === "islamique-lesson-22"), true);
});
