// Tea people offered a better life.
// Sixteen candidates were written and compared this round.
// The chosen line uses a concrete scene with an unexpected turn.
// Short, spoken, and instantly recognizable on first reading.
// Edit alpha this session: hook kept, wording tightened.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "3 PM, Dave. I'm empty, the kettle's gossiping, and the tea people just offered me a better life.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
// Edit beta this session: final line locked under the character cap.
