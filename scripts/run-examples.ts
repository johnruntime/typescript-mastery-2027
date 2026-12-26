// Runs every lesson example and solution; any thrown error fails the check.
import { execFileSync } from "node:child_process";
import { globSync } from "node:fs";

const files = globSync(["0*-*/**/*.{js,cjs,mjs,ts}", "solutions/**/*.{js,cjs,mjs,ts}"], {
  exclude: ["**/demo/**", "**/node_modules/**", "**/*.d.ts"],
});

for (const file of files) {
  execFileSync(process.execPath, [file], { stdio: ["ignore", "ignore", "inherit"] });
}
console.log(`Ran ${files.length} example and solution files.`);
