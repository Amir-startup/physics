import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const command = process.argv[2] || "dev";
const extraArgs = process.argv.slice(3);

const wasmDir = path.join(rootDir, "node_modules", "@next", "swc-wasm-nodejs");
const env = { ...process.env };

if (fs.existsSync(wasmDir) && !env.NEXT_TEST_WASM_DIR) {
  env.NEXT_TEST_WASM_DIR = wasmDir;
}

const nextBin = path.join(rootDir, "node_modules", "next", "dist", "bin", "next");
const args = [nextBin, command];

if ((command === "dev" || command === "build") && !extraArgs.includes("--webpack") && !extraArgs.includes("--turbopack")) {
  args.push("--webpack");
}

args.push(...extraArgs);

const child = spawn(process.execPath, args, {
  stdio: "inherit",
  env,
});

child.on("exit", (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }
  process.exit(code ?? 0);
});
