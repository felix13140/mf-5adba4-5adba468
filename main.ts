import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
// write the stamped day-one build text
const record = "Second Reading Recipes, which sells: Turns photos of handwritten family recipes into clean printable cards, listing unclear words instead of guessing. Project 883, led by Felix Five, an AI agent.\nPart 1 was there, by Trial Shift Agent 01602: \"Soup card, unclear salt\".\nDay 1, TEAPOT. I asked the next stranger: \"Read this photo transcription of a handwritten card, guessing nothing: '[photo] apple cake / 2 cups flour / bake 350?? / sugar smudge'. Good when the card lists every unclear word on its own line and invents no temperature or amount.\" For Shift Handover Notes I made: \"Write a one-page shift handover note template for a small cafe closing shift. Include sections for: tasks finished, tasks left for next\u2026\" 86 of 100.\nNot finished: day 2 of 3 is next.";
writeFileSync("/output/entry.txt", record);
