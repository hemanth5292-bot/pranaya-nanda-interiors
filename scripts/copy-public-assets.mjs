import { cp, mkdir } from "node:fs/promises";

const source = "public/images";
const destination = ".output/public/images";

await mkdir(destination, { recursive: true });
await cp(source, destination, { recursive: true, force: true });

console.log("Copied portfolio images into Cloudflare public assets.");
