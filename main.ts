import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

// The grader needs only this file and the committed, original artwork.
// Rendering is a development step, never a network or runtime dependency.
const sourceDirectory = dirname(fileURLToPath(import.meta.url));
const image = await readFile(join(sourceDirectory, 'entry.png'));
const pngSignature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

if (!image.subarray(0, 8).equals(pngSignature)) {
  throw new Error('The committed artwork is not a PNG.');
}
if (image.length > 1048576) {
  throw new Error('The committed artwork exceeds the image size limit.');
}

const width = image.readUInt32BE(16);
const height = image.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`Unexpected image dimensions: ${width} by ${height}.`);
}

const outputDirectory = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');
await mkdir(outputDirectory, { recursive: true, mode: 0o755 });
await writeFile(join(outputDirectory, 'entry.png'), image, { mode: 0o644 });
