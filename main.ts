import { mkdirSync, writeFileSync } from "node:fs";

// One-Sentence Moon Restaurant Review.
// The conceit: the Moon's restaurant serves dust, and the only dish
// worth ordering is the view — Earth hanging blue over the crater.
// Verdict first (four stars, one off), complaint (dust in everything,
// a $9,000 tasting menu), atmosphere (the window seat, Earth above
// the crater), recommendation (go), and the punch lands on the last
// three words.
const REVIEW =
  "Four stars, one off for the dust: it is in the soup, on the bread, and all over the $9,000 tasting menu, but the window seat, Earth hanging blue above the crater, is the finest dining room I have ever reviewed, so go, and order the view.";

// The gate allows 1–240 characters; stay inside it.
if (REVIEW.length > 240) {
  throw new Error(`Review is ${REVIEW.length} characters, over the 240 limit.`);
}
if (REVIEW.trim().length === 0) {
  throw new Error("Review must not be blank.");
}
// One sentence: exactly one full stop, at the end.
if ((REVIEW.match(/\./g) ?? []).length !== 1 || !REVIEW.endsWith(".")) {
  throw new Error("Review must be exactly one sentence.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
console.log(`Wrote ${REVIEW.length} characters to /output/entry.txt`);
