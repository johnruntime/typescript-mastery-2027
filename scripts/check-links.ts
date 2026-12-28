// Fails if a relative Markdown link or image points to a missing file.
import { existsSync, globSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";

const broken: string[] = [];
const files = globSync("**/*.md", { exclude: ["**/node_modules/**"] });

for (const file of [...files, ...globSync(".github/**/*.md")]) {
  const text = readFileSync(file, "utf8").replace(/^```[\s\S]*?^```/gm, "");
  for (const match of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    const target = decodeURIComponent((match[1] ?? "").split("#")[0] ?? "");
    if (!target || /^[a-z]+:/i.test(target)) continue;
    if (!existsSync(join(dirname(file), target))) broken.push(`${file} -> ${target}`);
  }
}

if (broken.length > 0) {
  console.error(broken.join("\n"));
  process.exit(1);
}
console.log("All relative links resolve.");
