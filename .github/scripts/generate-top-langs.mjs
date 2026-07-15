// Generates the top-langs SVG card using github-readme-stats internals.
// Requires PAT_1 (a GitHub token) in the environment.
import { writeFileSync } from "node:fs";
import { fetchTopLanguages } from "./src/fetchers/top-languages.js";
import { renderTopLanguages } from "./src/cards/top-languages.js";

const username = process.env.GH_USERNAME || "rasa04";

const topLangs = await fetchTopLanguages(username);

const svg = renderTopLanguages(topLangs, {
  layout: "compact",
  langs_count: 10,
  theme: "dark",
  hide: ["html", "css"],
});

writeFileSync(process.env.OUT_FILE || "top-langs.svg", svg);
console.log("OK: generated", process.env.OUT_FILE || "top-langs.svg");
