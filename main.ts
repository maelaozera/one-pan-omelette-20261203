import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const lines: string[] = [
  "One Pan, One Perfect Omelette",
  "",
  "3 large eggs; 15 g butter; 30 g Gruyere, grated; 1 tbsp chives; 1/4 tsp salt; 1 tsp cold water.",
  "",
  "1. Whisk eggs, salt and water for 30 seconds until uniform, no white streaks left.",
  "2. Heat a 20 cm pan on medium for 1 minute, then melt the butter until it foams.",
  "3. Pour in the eggs. Stir slowly for 20 seconds, then leave to set for 30 seconds.",
  "4. Scatter cheese and chives on top. Tilt the pan, fold in thirds, slide onto a plate.",
  "Total: about 2 minutes. Serve at once, while the centre is still soft and glossy.",
  "",
  "Variation: Mushroom and thyme - saute 60 g mushrooms in butter for 3 minutes, add 1/2 tsp thyme.",
  "Variation: Smoked salmon - fill with 40 g salmon, 1 tbsp cream cheese, dill and lemon zest.",
  "",
  "Tip: keep the heat medium - high heat sets the eggs too fast and turns them rubbery.",
  "Tip: take it off the heat while the top is still glossy; leftover heat finishes it gently.",
  "Tip: use room-temperature eggs; cold water whisked in keeps it fluffy and light.",
];

const output = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(output), { recursive: true });
writeFileSync(output, lines.join("\n"), "utf8");
