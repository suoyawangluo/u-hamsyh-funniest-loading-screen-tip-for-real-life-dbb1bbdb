import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One loading-screen tip for surviving everyday adult life (<=25 words, <=160 chars).
const tip =
  "Tip: Ignoring the dishes, the group chat, and your bank app doesn't pause them — it schedules all three boss fights for the same morning.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), tip + "\n", "utf8");
