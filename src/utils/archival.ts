import { existsSync } from 'node:fs';
import path from 'node:path';

/**
 * Memeriksa apakah berkas sampul WebP final sudah ditempatkan di public/images/books/.
 * Jika belum ada, komponen sampul menampilkan sampul tipografis hardcover editorial (tanpa 404).
 */
export function hasPublicAsset(assetPath: string | undefined): boolean {
  if (!assetPath || !assetPath.startsWith('/')) {
    return false;
  }
  const relative = assetPath.replace(/^\/+/, '');
  const fullPath = path.join(process.cwd(), 'public', relative);
  return existsSync(fullPath);
}

export const SPOILER_ORDER = {
  'none': 0,
  'book-1': 1,
  'book-2': 2,
  'book-3': 3,
  'book-4': 4,
  'book-5': 5,
} as const;

export type SpoilerLevel = keyof typeof SPOILER_ORDER;

export const SPOILER_LABELS: Record<SpoilerLevel, string> = {
  'none': 'Aman Tanpa Spoiler',
  'book-1': 'Spoiler Buku I',
  'book-2': 'Spoiler Buku II',
  'book-3': 'Spoiler Buku III',
  'book-4': 'Spoiler Buku IV',
  'book-5': 'Spoiler Buku V',
};
