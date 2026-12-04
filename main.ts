import { mkdirSync, writeFileSync } from "node:fs";

// One-line plan: flip dollar-store phone chargers on Facebook Marketplace
// within 7 days — $20 stock + $5 bus fare, $36 target, $2 fallback price.
const ENTRY =
  "Monday spend $20 on 20 phone chargers at $1 each from a dollar store, list them at $3 each on Facebook Marketplace; keep $5 for bus fare; sell 12 by Sunday for $36, an $11 profit; if none sell by Wednesday, cut the price to $2.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
