/* global React */
// ============================================================
// Readup Hi-Fi — content model
// The reader is learning FRENCH and reading a French article from
// lemonde.example. Difficulty rewrites the article (Original → Easier 3).
// Looking up a French word gives an English gloss + a French example.
// ============================================================

// Per-level article. p1 is an array of parts; one part is the looked-up
// word object {word, def, example}. p2 is a plain string.
const RU_ARTICLE = {
  kicker: "Urbanisme",
  title: "Le conseil approuve un plan de transport pour le centre-ville",
  byline: "Le Monde · Camille Roussel",
  levels: {
    0: {
      p1: [
        "Le conseil municipal a approuvé un plan de transport controversé pour le centre-ville à l’issue de plusieurs mois de débats ",
        { word: "houleux", def: "heated; stormy", example: "Le débat fut houleux jusqu’au vote final." },
        ". Les élus espèrent désengorger les artères principales, tandis que les commerçants redoutent une baisse de la fréquentation.",
      ],
      p2: "Les partisans du projet soutiennent qu’il rendra la ville plus respirable ; ses détracteurs y voient une contrainte imposée sans véritable concertation avec les riverains.",
      p3: "Le calendrier de mise en œuvre s’étalera sur deux exercices budgétaires, le temps de réaménager les principaux carrefours et d’installer la nouvelle signalisation.",
    },
    1: {
      p1: [
        "Le conseil municipal a voté un nouveau plan de transport pour le centre-ville, après plusieurs mois de débats. Les élus veulent réduire la ",
        { word: "circulation", def: "traffic", example: "La circulation est dense le matin." },
        ". Mais les commerçants ont peur de perdre des clients.",
      ],
      p2: "Ceux qui soutiennent le projet pensent qu’il rendra la ville plus agréable. Ceux qui sont contre trouvent qu’on ne leur a pas assez demandé leur avis.",
      p3: "Le plan sera mis en place sur deux ans. Pendant ce temps, la ville va refaire les grands carrefours et poser de nouveaux panneaux.",
    },
    2: {
      p1: [
        "Le conseil municipal a voté un nouveau plan pour les transports du centre-ville, après des mois de ",
        { word: "discussion", def: "discussion; talks", example: "La discussion a duré longtemps." },
        ". Les élus veulent moins de voitures. Les commerçants ont peur de perdre des clients.",
      ],
      p2: "Certains aiment le projet. Ils pensent que la ville sera plus calme. D’autres ne sont pas d’accord. Ils disent qu’on ne leur a pas demandé leur avis.",
      p3: "Le plan sera mis en place sur deux ans. La ville va refaire les grands carrefours et poser de nouveaux panneaux.",
    },
    3: {
      p1: [
        "Le conseil a voté un nouveau ",
        { word: "plan", def: "plan", example: "C’est un bon plan." },
        " pour les transports du centre-ville. Les élus veulent moins de voitures. Les commerçants ont peur. Ils peuvent perdre des clients.",
      ],
      p2: "Des gens aiment le plan. Ils pensent que la ville sera plus calme. D’autres gens n’aiment pas le plan.",
      p3: "La ville va changer les grands carrefours. Elle va aussi poser de nouveaux panneaux. Cela va durer deux ans.",
    },
  },
};

// Panel preview card text = the first paragraph as a clean string per level.
const RU_SAMPLES = {
  0: "Le conseil municipal a approuvé un plan de transport controversé pour le centre-ville à l’issue de plusieurs mois de débats houleux. Les élus espèrent désengorger les artères principales, tandis que les commerçants redoutent une baisse de la fréquentation.",
  1: "Le conseil municipal a voté un nouveau plan de transport pour le centre-ville, après plusieurs mois de débats. Les élus veulent réduire la circulation. Mais les commerçants ont peur de perdre des clients.",
  2: "Le conseil municipal a voté un nouveau plan pour les transports du centre-ville, après des mois de discussion. Les élus veulent moins de voitures. Les commerçants ont peur de perdre des clients.",
  3: "Le conseil a voté un nouveau plan pour les transports du centre-ville. Les élus veulent moins de voitures. Les commerçants ont peur. Ils peuvent perdre des clients.",
};

const RU_LEVEL_LABEL = { 0: "Original", 1: "Easier 1", 2: "Easier 2", 3: "Easier 3" };

// Two-line truncated detection preview shown before analysis.
const RU_DETECT_PREVIEW =
  "Le conseil municipal a approuvé un plan de transport controversé pour le centre-ville à l’issue de plusieurs mois de débats houleux…";

const RU_ERRORS = {
  language:   { message: "We couldn’t detect the article language.", actionLabel: "Dismiss" },
  extraction: { message: "We couldn’t read this article. It may be behind a paywall or use an unsupported format.", actionLabel: "Dismiss" },
  rewrite:    { message: "Something went wrong. Please try again.", actionLabel: "Retry" },
  offline:    { message: "Check your internet connection and retry.", actionLabel: "Retry" },
  tooShort:   { message: "This article is too short to adjust.", actionLabel: "Dismiss" },
};

const RU_SEED_TERMS = [
  { term: "houleux", def: "heated; stormy" },
  { term: "désengorger", def: "to relieve congestion" },
  { term: "artère", def: "a main road; thoroughfare" },
  { term: "fréquentation", def: "footfall; patronage" },
  { term: "riverain", def: "a local resident" },
];

Object.assign(window, {
  RU_ARTICLE, RU_SAMPLES, RU_LEVEL_LABEL, RU_DETECT_PREVIEW, RU_ERRORS, RU_SEED_TERMS,
});
