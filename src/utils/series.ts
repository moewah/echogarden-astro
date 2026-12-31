// 秩序与回响 | EchoGarden | NEW
// Repository: https://github.com/moewah/echogarden-astro.git
// Copyright (c) EchoGarden (https://github.com/moewah/echogarden-astro)
// Licensed under MIT

import { seriesConfig } from '@config/index';
import type { WeeklyPost } from './weekly';

/** 系列中的一期：构建期算好呈现所需的全部字段，模板不计算 */
export interface SeriesItem {
  post: WeeklyPost;
  issue: string;
  title: string;
  href: string;
  date: Date;
  isCurrent: boolean;
}

/** 一篇文章所属的系列（含所有同 ID 期次，最旧在前） */
export interface WeeklySeries {
  id: string;
  title: string;
  items: SeriesItem[];
}

/** 构建期解析文章所属系列；无字段 / 未登记 / 仅本篇均返回 null */
export function getWeeklySeries(current: WeeklyPost, all: WeeklyPost[]): WeeklySeries | null {
  const id = current.data.series;
  if (!id) return null;

  const meta = seriesConfig.series.find((s) => s.id === id);
  if (!meta) {
    console.warn(`[series] 未登记的系列 ID "${id}"（${current.data.slug}）：请在 src/config/seriesConfig.ts 登记，或移除该字段`);
    return null;
  }

  const items = all
    .filter((p) => p.data.series === id)
    .sort((a, b) => {
      const diff = a.data.date.getTime() - b.data.date.getTime();
      if (diff !== 0) return diff;
      return a.data.issue.localeCompare(b.data.issue, undefined, { numeric: true });
    })
    .map((post) => ({
      post,
      issue: post.data.issue,
      title: post.data.title,
      href: `/weekly/${post.data.slug}/`,
      date: post.data.date,
      isCurrent: post.id === current.id,
    }));

  // 一篇不成系列
  if (items.length < 2) return null;
  return { id, title: meta.title, items };
}
