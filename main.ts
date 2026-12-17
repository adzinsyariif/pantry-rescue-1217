import { mkdirSync, writeFileSync } from "node:fs";

const card = `MIDNIGHT CHILI-TUNA AGLIO E OLIO
Serves 1, 12 minutes, zero shopping.

INGREDIENTS
90g spaghetti; 80g tin tuna in oil (keep the oil)
3 tbsp olive oil total, incl. tuna oil; 3 garlic cloves, sliced thin
1 tsp chili flakes; 10g salt for 1L pasta water; black pepper
1 tsp lemon juice or vinegar; 2 tbsp breadcrumbs (optional)

METHOD
1. Boil pasta in 1L salted water, 1 min shy of packet time. Save 250ml pasta water.
2. Cold pan: oils, garlic, chili. Medium-low 2-3 min, until garlic edges turn pale gold, never brown.
3. Add drained pasta + 120ml pasta water. Toss hard on medium 60-90 sec until glossy and clinging.
4. Off heat: flake in tuna, lemon, 10 grinds pepper. Toss once; loosen 1 tbsp water at a time if tight.
5. Top with breadcrumbs toasted dry 1 min. Eat from the pan.

PRO TIP: Tuna goes in OFF the heat. Re-cooked tuna turns chalky and fishy; warmed only by pasta it stays silky, and its oil + starchy water emulsifies into sauce.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", card, "utf8");
console.log(card.length);
