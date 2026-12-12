// 秩序与回响 | EchoGarden | NEW
// Repository: https://github.com/moewah/echogarden-astro.git
// Copyright (c) EchoGarden (https://github.com/moewah/echogarden-astro)
// Licensed under MIT

import { getCollection, type CollectionEntry } from 'astro:content';
import { siteConfig } from '@config/index';

export type Album = CollectionEntry<'albums'>;
export type AlbumPhoto = Album['data']['photos'][number];

// 作者回退链：照片级 → 专辑级 → 站点主人（必有值）
export function albumAuthor(album: Album): string {
  return album.data.author ?? siteConfig.profile.name;
}

// 索引排序：编号倒序陈列（最新一册在最前），misc 散记固定置底。
// 顺序与编号严格同源：编号按「date 升序 + 同日按 id 升序」分配，
// 陈列就是它反过来的镜像——所以书架从上到下读到的编号一定是 004 → 001 连续递减。
// 同日照旧按 id（文件名字母序）比，只是取反，避免并列时出现断号。
export async function getSortedAlbums(): Promise<Album[]> {
  const albums = await getCollection('albums');
  return albums.sort((a, b) => {
    if (a.id === 'misc') return 1;
    if (b.id === 'misc') return -1;
    const ta = a.data.date.getTime();
    const tb = b.data.date.getTime();
    if (ta !== tb) return tb - ta;
    return b.id.localeCompare(a.id);
  });
}

// 影辑条目编号使用 MW-CAT-NNN，避免与影辑索引页的 MW-ALB-NNN 撞号。
// 编号按「发布时间升序」分配：最早的一册拿 001，之后依次接号——它表达这一册在时间线上的位置，
// 与索引页展示顺序（date 倒序、最新在前）解耦：新册加入只会让新册接号，旧册编号不动。
// 同日并列按内容集合加载顺序（文件名字母序）定序，结果确定可复现；要调同级先后就改 date。
export function albumCode(index: number): string {
  return `MW-CAT-${String(index + 1).padStart(3, '0')}`;
}

// 全量编号表：页面只渲染分页切片，编号必须由整卷册架算，否则翻页后编号会从 001 重来。
// 比较器与 getSortedAlbums 严格互为镜像（date 升序 + 同日 id 升序），
// 不依赖传入数组的顺序——否则调用方换个排序就会连号一起改。
export function albumCodes(albums: Album[]): Map<string, string> {
  const chronological = [...albums].sort((a, b) => {
    const ta = a.data.date.getTime();
    const tb = b.data.date.getTime();
    if (ta !== tb) return ta - tb;
    return a.id.localeCompare(b.id);
  });
  return new Map(chronological.map((album, i) => [album.id, albumCode(i)]));
}

// 封面：cover 标注的照片；未标注则回退第一张（highlight 专职首页高光与背景池，不影响封面）
export function albumCover(album: Album): AlbumPhoto | undefined {
  return album.data.photos.find((p) => p.cover) ?? album.data.photos[0];
}

// 高光影像源（首页高光板块与背景图播放池共用）：
// 仅返回 highlight 标注的照片；无标注则留空，由页面渲染空状态。
// 统一按 time 倒序（无时间排最后），limit 默认 6。
export function featuredPhotos(albums: Album[], limit = 6) {
  const highlighted = albums
    .flatMap((album) =>
      album.data.photos.map((photo, index) => ({ album, photo, index }))
    )
    .filter(({ photo }) => photo.highlight)
    .sort((a, b) => (b.photo.time?.getTime() ?? 0) - (a.photo.time?.getTime() ?? 0))
    .slice(0, limit);
  return highlighted;
}

// 详情页精选层：cover + highlight 标注的照片，按册内原始顺序返回。
// 语义与 featuredPhotos 不同——featured 是「跨册取高光」、只认 highlight（首页用），
// selected 是「本册哪几张值得整幅展开」、cover 也算（封面必然是本册的代表帧）。
// 不截断（2026-11-28 修正）：作者标几张高光就展开几张——截断是替作者做减法，
// 标了 3 张高光只展开 2 张，读者会以为第 3 张被漏了。
// 一张都未标注时回退第一张：否则精选层整层消失，详情页退化为只有印样条，
// 而印样条的小样撑不起「本册长什么样」的第一印象。
export function selectedPhotos(album: Album) {
  const picked = album.data.photos
    .map((photo, index) => ({ photo, index }))
    .filter(({ photo }) => photo.cover || photo.highlight);
  if (picked.length === 0) return [{ photo: album.data.photos[0], index: 0 }];
  return picked;
}

// 专辑级标签并集：详情页底部集中展示一次，替代逐张重复的标签带。
// 保持首次出现顺序（先专辑级 tags、再逐张 tags），不排序——顺序本身就是拍摄动线。
export function albumTagUnion(album: Album): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const t of [...(album.data.tags ?? []), ...album.data.photos.flatMap((p) => p.tags ?? [])]) {
    if (!seen.has(t)) {
      seen.add(t);
      out.push(t);
    }
  }
  return out;
}

// 专辑级地点并集：地点逐张不同（同一天可能跨几个拍摄点）时并集才有意义；
// 空地点不参与，保持首次出现顺序（拍摄动线）。
export function albumLocationUnion(album: Album): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const p of album.data.photos) {
    if (p.location && !seen.has(p.location)) {
      seen.add(p.location);
      out.push(p.location);
    }
  }
  return out;
}

// ===== 接触印样组织方式（sheet.mode，2026-12-12）=====
// 持续生长卷（open: true）随时间膨胀，平铺的「整卷一次看完」承诺会破产。
// 三种模式只改陈列顺序与分组，不改编号：FIG 号、#fig-N 锚点、JSON-LD 均按 photos[] 原序。
export interface SheetPhotoItem {
  photo: AlbumPhoto;
  index: number;
  inSelected: boolean;
  // 灯箱预取范围标识：years 按年份组、flat 全卷、精选层归 selected。
  // 导航范围（灯箱箭头）不受它影响，只决定「后台替你预取哪些帧」。
  scope?: string;
}

// 拍摄时间倒序：有 time 的优先，无 time 排后；同日按原 index 稳定兜底。
// 年份取 ISO 年（与 formatDate 的 UTC 口径一致，避免跨年边界本地时区错位）。
function byTimeDesc(a: SheetPhotoItem, b: SheetPhotoItem): number {
  const ta = a.photo.time?.getTime() ?? -Infinity;
  const tb = b.photo.time?.getTime() ?? -Infinity;
  if (tb !== ta) return tb - ta;
  return a.index - b.index;
}
// 拍摄年份：ISO 年（与 formatDate 的 UTC 口径一致，避免跨年边界本地时区错位）。
// 仅本文件内部分组使用，不导出。
function photoYear(photo: AlbumPhoto): number | null {
  return photo.time ? Number(photo.time.toISOString().slice(0, 4)) : null;
}

export interface SheetYearGroup {
  year: number | null; // null = 未标注时间，置底
  items: SheetPhotoItem[];
  start?: Date; // 该组最早帧（无 time 组为 undefined）
  end?: Date; // 该组最晚帧
}

// years：按年倒序分组，年内倒序。无 time 的帧归 year=null 组，排在所有年份之后。
export function groupSheetByYear(items: SheetPhotoItem[]): SheetYearGroup[] {
  const map = new Map<number | null, SheetPhotoItem[]>();
  for (const item of [...items].sort(byTimeDesc)) {
    const year = photoYear(item.photo);
    if (!map.has(year)) map.set(year, []);
    map.get(year)!.push(item);
  }
  return [...map.entries()].map(([year, items]) => {
    const times = items.map((i) => i.photo.time).filter((t): t is Date => t instanceof Date);
    return {
      year,
      items,
      start: times.length ? new Date(Math.min(...times.map((t) => t.getTime()))) : undefined,
      end: times.length ? new Date(Math.max(...times.map((t) => t.getTime()))) : undefined,
    };
  });
}
