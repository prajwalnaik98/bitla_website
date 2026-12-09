import { mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const source = fileURLToPath(new URL("../brand/logo-original.jpeg", import.meta.url));
const output = new URL("../public/brand/", import.meta.url);
const trim = { background: "#ffffff", threshold: 25 };

await mkdir(output, { recursive: true });
const logo = await sharp(source).trim(trim).png().toBuffer();
await sharp(logo)
  .resize({ width: 600, withoutEnlargement: true })
  .toFile(fileURLToPath(new URL("logo.png", output)));

// This crop ends in the white gap between the mark and the wordmark.
const mark = await sharp(source)
  .extract({ left: 0, top: 0, width: 595, height: 893 })
  .png().toBuffer();
const trimmedMark = await sharp(mark).trim(trim).png().toBuffer();
const centeredMark = await sharp(trimmedMark)
  .resize(416, 416, { fit: "contain", background: "#ffffff" })
  .png().toBuffer();
await sharp(centeredMark)
  .extend({ top: 48, bottom: 48, left: 48, right: 48, background: "#ffffff" })
  .toFile(fileURLToPath(new URL("../app/icon.png", import.meta.url)));
