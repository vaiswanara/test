import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import * as esbuild from "esbuild";

const testsDir = path.dirname(fileURLToPath(import.meta.url));
const engineEntry = path.resolve(testsDir, "../../../engine/lib/browser/panchangam.js");

const testFiles = fs
  .readdirSync(testsDir)
  .filter((f) => f.endsWith(".test.ts") || f.endsWith(".test.mjs"))
  .sort();

const runnableTargets = [];
const tempOutDir = fs.mkdtempSync(path.join(os.tmpdir(), "ejataka-tests-"));

try {
  await Promise.all(
    testFiles.map(async (file) => {
      const fullPath = path.join(testsDir, file);
      if (file.endsWith(".test.ts")) {
        const outFile = path.join(tempOutDir, `${file}.mjs`);
        await esbuild.build({
          entryPoints: [fullPath],
          bundle: true,
          platform: "node",
          format: "esm",
          alias: { "@engine": engineEntry },
          outfile: outFile,
          logLevel: "silent",
        });
        runnableTargets.push(outFile);
      } else {
        runnableTargets.push(fullPath);
      }
    }),
  );

  runnableTargets.sort();
  execFileSync(process.execPath, ["--test", ...runnableTargets], { stdio: "inherit" });
} finally {
  fs.rmSync(tempOutDir, { recursive: true, force: true });
}
