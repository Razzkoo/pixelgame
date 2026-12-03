/**
 * lib/assetPath.ts
 * Pencari lokasi aset di folder /public (dipakai Kaboom & komponen React).
 *
 * Urutan pencarian untuk tiap file:
 *   1. KNOWN_LOCATIONS  -> folder yang sudah diketahui untuk file tertentu (mis. fx_slash_sheet.png di /elements/ui)
 *   2. folder khusus jenis aset: /sprites/<jenis>, /tilesets/<jenis>, /elements/<jenis>, ...
 *   3. folder umum tambahan (EXTRA_DIRS): /elements/ui, /elements, /ui/elements, /sprites, /tilesets, ...
 * Hasil di-cache agar tidak melakukan HEAD request berulang.
 */
import { useEffect, useState } from 'react';

export const BLANK_PNG =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==';

export type AssetKind = 'characters' | 'monsters' | 'obstacles' | 'items' | 'backgrounds' | 'ui';

/** Lokasi pasti untuk file tertentu (dicoba lebih dulu sehingga tidak ada 404 beruntun). */
const KNOWN_LOCATIONS: Record<string, string[]> = {
  'fx_slash_sheet.png': ['/elements/ui'],
  'btn_attack.png': ['/elements/ui', '/ui/elements'],
};

/** Folder umum yang selalu dicoba di akhir untuk semua jenis aset. */
const EXTRA_DIRS = [
  '/elements/ui', '/elements/items', '/elements', '/ui/elements', '/ui/items', '/ui',
  '/sprites/ui', '/tilesets/ui', '/sprites', '/tilesets', '/assets', '',
];

function candidateDirs(kind: AssetKind): string[] {
  let dirs: string[];
  if (kind === 'ui') {
    dirs = ['/ui/elements', '/ui/popups', '/elements/ui', '/elements'];
  } else {
    dirs = [`/sprites/${kind}`, `/tilesets/${kind}`, `/elements/${kind}`, `/assets/${kind}`, `/${kind}`];
    if (kind === 'backgrounds') dirs.unshift('/tilesets/backgrounds', '/tilesets/scenes', '/sprites/scenes', '/scenes');
  }
  // gabungkan + hilangkan duplikat dengan urutan tetap
  return Array.from(new Set([...dirs, ...EXTRA_DIRS]));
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
    // 1) lokasi yang sudah diketahui
    for (const f of files) {
      for (const dir of KNOWN_LOCATIONS[f] ?? []) {
        const url = `${dir}/${f}`.replace(/\/{2,}/g, '/');
        if (await exists(url)) return url;
      }
    }
    // 2) + 3) folder jenis aset lalu folder umum
    const dirs = candidateDirs(kind);
    for (const dir of dirs) {
      for (const f of files) {
        const url = `${dir}/${f}`.replace(/\/{2,}/g, '/');
        if (await exists(url)) return url;
      }
    }
    console.warn(`[Memori] Aset tidak ditemukan: ${files.join(' | ')} (dicoba: ${dirs.join(', ')})`);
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