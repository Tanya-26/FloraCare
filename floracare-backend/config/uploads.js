import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const backendDirectory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export const uploadDirectory = path.join(backendDirectory, 'uploads');

mkdirSync(uploadDirectory, { recursive: true });
