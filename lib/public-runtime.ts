import {preloadedMediaUrl} from './media-memory';
declare const __WORDQUEST_BASE__: string;
declare const __WORDQUEST_STATIC__: boolean;
export const staticPreview = typeof __WORDQUEST_STATIC__ !== 'undefined' && __WORDQUEST_STATIC__;
export function publicAssetPath(path: string) {
  if(/^data:image\/(jpeg|webp|png);base64,/.test(path))return path;
  // Only published homework images use these immutable, per-file capability URLs.
  if(/^wq-media\/[a-f0-9-]{36}\.(?:jpeg|webp|png)$/.test(path)){
    return 'https://lzsljehuuezdlssrgzwe.supabase.co/functions/v1/wq-lesson-image/' + path.slice('wq-media/'.length);
  }
  const base = typeof __WORDQUEST_BASE__ === 'undefined' ? '/' : __WORDQUEST_BASE__;
  return base + path.replace(/^\//, '');
}

export function publicAsset(path:string){return preloadedMediaUrl(publicAssetPath(path))}
