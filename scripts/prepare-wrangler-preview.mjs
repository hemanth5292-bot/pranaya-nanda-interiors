import { cp, access, readFile, writeFile, mkdir } from "node:fs/promises";

const sourceImages = "public/images";
const outputImages = "dist/client/images";

try {
  await access(sourceImages);
  await mkdir("dist/client", { recursive: true });
  await cp(sourceImages, outputImages, { recursive: true, force: true });
  console.log("Copied portfolio images into the generated client directory.");
} catch (error) {
  if (error?.code !== "ENOENT") throw error;
  console.log("No public/images folder in this branch; skipping the optional image copy.");
}

const configPath = "dist/server/wrangler.json";
const config = JSON.parse(await readFile(configPath, "utf8"));
config.previews ??= {};

await writeFile(configPath, JSON.stringify(config, null, 2) + "\n");
console.log("Added previews configuration to generated Wrangler config.");
