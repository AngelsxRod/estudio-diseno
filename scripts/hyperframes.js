// HyperFrames con la versión fijada en package.json: npm run hyperframes -- check|render <carpeta>
import { HYPERFRAMES, npm } from "./comun.js";

const r = npm("npx", ["-y", `hyperframes@${HYPERFRAMES}`, ...process.argv.slice(2)],
  { stdio: "inherit", env: { ...process.env, DO_NOT_TRACK: "1" } });
process.exitCode = r.status ?? 1;
