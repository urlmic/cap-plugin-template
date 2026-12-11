import { execFileSync } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../", import.meta.url));
const npm = process.env.npm_execpath;
if (!npm) throw new Error("Run this test through npm run test:consumer");
const temp = mkdtempSync(join(tmpdir(), "cap-plugin-consumer-"));
const app = join(temp, "app");

function run(args, cwd, env = process.env) {
  execFileSync(process.execPath, args, { cwd, env, stdio: "inherit" });
}

try {
  run([npm, "pack", "--pack-destination", temp], root);
  const tarballs = readdirSync(temp).filter((name) => name.endsWith(".tgz"));
  if (tarballs.length !== 1) throw new Error("Expected exactly one npm tarball");

  cpSync(join(root, "test", "consumer", "app"), app, { recursive: true });
  const manifestPath = join(app, "package.json");
  const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
  const cds = JSON.parse(
    readFileSync(join(root, "node_modules", "@sap", "cds", "package.json"), "utf8"),
  );
  manifest.dependencies["@sap/cds"] = cds.version;
  writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
  const tarball = join(temp, tarballs[0]);
  run([npm, "install", "--ignore-scripts", "--no-audit", "--no-fund", tarball], app);

  for (const enabled of [true, false]) {
    const installed = JSON.parse(readFileSync(manifestPath, "utf8"));
    installed.cds.capPluginTemplate.enabled = enabled;
    writeFileSync(manifestPath, JSON.stringify(installed, null, 2) + "\n");
    run(["--test", "probe.test.cjs"], app, {
      ...process.env,
      EXPECT_PLUGIN_HEADER: String(enabled),
    });
  }
} finally {
  rmSync(temp, { recursive: true, force: true });
}
