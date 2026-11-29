/**
 * lib/assetPath.ts
 * Pencari lokasi aset di folder /public (dipakai Kaboom & komponen React).
 * Mencoba beberapa folder umum: /sprites/<jenis>, /tilesets/<jenis>, /ui/..., dll.
 * Hasil di-cache agar tidak melakukan HEAD request berulang.
 */
import { useEffect, useState } from 'react';

export const BLANK_PNG =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==';

export type AssetKind = 'characters' | 'monsters' | 'obstacles' | 'items' | 'backgrounds' | 'ui';

function candidateDirs(kind: AssetKind): string[] {
  if (kind === 'ui') return ['/ui/elements', '/ui/popups', '/ui', '/sprites/ui', '/tilesets/ui'];
  const dirs = [
    `/sprites/${kind}`, `/sprites`, `/tilesets/${kind}`, `/tilesets`,
    `/${kind}`, `/assets/${kind}`, `/assets`, ``,
  ];
  if (kind === 'backgrounds') dirs.splice(2, 0, '/tilesets/scenes', '/sprites/scenes', '/scenes');
  return dirs;
}

async function exists(url: string): Promise<boolean> {
  try {
    const res = await fetch(url, { method: 'HEAD', cache: 'force-cache' });
    return res.ok && (res.headers.get('content-type') ?? '').startsWith('image');
  } catch {
    return false;
  }
}

const cache = new Map<string, Promise<string | null>>();

/** Cari file; kembalikan URL pertama yang ada, atau null (dengan peringatan di console). */
export function resolveAsset(kind: AssetKind, files: string[]): Promise<string | null> {
  const key = `${kind}:${files.join('|')}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const p = (async () => {
    for (const dir of candidateDirs(kind)) {
      for (const f of files) {
        const url = `${dir}/${f}`.replace(/\/{2,}/g, '/');
        if (await exists(url)) return url;
      }
    }
    console.warn(`[Memori] Aset tidak ditemukan: ${files.join(' | ')} (dicoba: ${candidateDirs(kind).join(', ')})`);
    return null;
  })();
  cache.set(key, p);
  return p;
}

/** Hook React: undefined = sedang mencari, null = tidak ada, string = URL. */
export function useResolvedAsset(kind: AssetKind, file: string): string | null | undefined {
  const [url, setUrl] = useState<string | null | undefined>(undefined);
  useEffect(() => {
    let alive = true;
    resolveAsset(kind, [file]).then((u) => alive && setUrl(u));
    return () => {
      alive = false;
    };
  }, [kind, file]);
  return url;
}