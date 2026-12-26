import { execFileSync } from "node:child_process";
import { cp, mkdtemp, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// Pages can only serve static files. Omit the POST handler in an isolated copy
// so the full application and its local development server remain untouched.
const root = fileURLToPath(new URL("../", import.meta.url));
const work = await mkdtemp(join(tmpdir(), "quntax-pages-"));
try {
  for (const item of [
    "app", "components", "lib", "public", "next.config.mjs",
    "package.json", "package-lock.json", "postcss.config.mjs", "tsconfig.json",
  ]) {
    await cp(join(root, item), join(work, item), {
      recursive: true,
      filter: (path) => path !== join(root, "app", "api"),
    });
  }
  await symlink(join(root, "node_modules"), join(work, "node_modules"), "junction");
  execFileSync(process.execPath, [join(work, "node_modules/next/dist/bin/next"), "build", "--webpack"], {
    cwd: work,
    stdio: "inherit",
    env: {
      ...process.env,
      NEXT_PUBLIC_GITHUB_PAGES: "true",
      NEXT_PUBLIC_SITE_URL: "https://jerome-prakash-l.github.io/QuantaX/",
    },
  });
  const output = join(root, "out");
  await writeFile(join(work, "out", ".nojekyll"), "");
  await rm(output, { recursive: true, force: true });
  await cp(join(work, "out"), output, { recursive: true });
} finally {
  await rm(work, { recursive: true, force: true });
}
