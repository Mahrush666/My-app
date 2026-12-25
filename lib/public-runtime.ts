import {preloadedMediaUrl} from './media-memory';
declare const __WORDQUEST_BASE__: string;
declare const __WORDQUEST_STATIC__: boolean;
export const staticPreview = typeof __WORDQUEST_STATIC__ !== 'undefined' && __WORDQUEST_STATIC__;
export function publicAssetPath(path: string) {
  if(/^data:image\/(jpeg|webp|png);base64,/.test(path))return path;
  const base = typeof __WORDQUEST_BASE__ === 'undefined' ? '/' : __WORDQUEST_BASE__;
  return base + path.replace(/^\//, '');
}

export function publicAsset(path:string){return preloadedMediaUrl(publicAssetPath(path))}
