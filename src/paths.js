import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
export const FONTS_DIR = join(ROOT, "fonts");
export const EXAMPLES_DIR = join(ROOT, "examples");
export const GALLERY_DIR = join(ROOT, "gallery");
