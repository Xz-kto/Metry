import { build } from "vite";
import { cp, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
process.chdir(fileURLToPath(new URL(".", import.meta.url)));
// Only generated bundles are replaced. Catalog and original artwork stay in the site root.
await build();
await rm("../bundle", { recursive: true, force: true });
await cp("dist/bundle", "../bundle", { recursive: true });
await cp("dist/index.html", "../index.html");
