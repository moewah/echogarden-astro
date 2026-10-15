// 秩序与回响 | EchoGarden | NEW
// Repository: https://github.com/moewah/echogarden-astro.git
// Copyright (c) EchoGarden (https://github.com/moewah/echogarden-astro)
// Licensed under MIT

import { albumsConfig, routesConfig, weeklyConfig, remoteBlogConfig, projectsConfig } from '@config/index';
import { i18n } from '@i18n';

// 首页板块编号（SEC.NN）生成制：板块顺序是唯一事实，编号在构建时推导。
// 周刊（weekly）与外部博客 RSS（remoteBlog）是两个独立板块，各自开关、可同时存在：
// 周刊紧接关于我、在高光定格之前；外部博客 RSS 紧随高光定格之后。关闭各自回收编号，不断档。
// 渲染顺序另由 pages/index.astro 决定，须与 ORDER 保持一致——两者错位会导致编号与视觉顺序不符。
// 注意：NO. MW-2018-NNN 页面档案号是身份编号，不参与本顺延体系。
const ORDER = ['about', 'weekly', 'photos', 'remoteBlog', 'projects', 'elsewhere', 'sponsor'] as const;
type SectionKey = (typeof ORDER)[number];

const active = ORDER.filter((key) => {
  if (key === 'photos') return albumsConfig.enabled;
  if (key === 'weekly') return weeklyConfig.enabled;
  if (key === 'remoteBlog') return remoteBlogConfig.enabled;
  if (key === 'projects') return projectsConfig.enabled;
  return true;
});

// 类型上声明全键：关闭时对应值运行时为 undefined，
// 但彼时对应板块不渲染，不会被读取。
export const sectionNo: Record<SectionKey, string> = Object.fromEntries(
  active.map((key, i) => [key, `SEC.${String(i + 1).padStart(2, '0')}`])
) as Record<SectionKey, string>;

// hero 目录：与板块同序同源，开关联动过滤与重排。
// 末行不是板块：留言（CORR）以「另一卷」的身份进目录——编号位显示卷号（来自
// i18n.sections.guestbook.no）而不是 SEC 序号，所以**不进序号生成**，也不参与板块开关的顺延；
// href 取 routesConfig.guestbook（另一个页面的门，行尾 ↗ 预告它离开本页）。
// 每一行都带 other 字段（板块项 false）：行形状一致，模板里读 item.other 才不会碰到联合类型收不紧的问题。
const sectionRows = i18n.hero.nav
  .filter((item) => {
    if (item.href === '#highlights') return albumsConfig.enabled;
    if (item.href === '#weekly') return weeklyConfig.enabled;
    if (item.href === '#remote-blog') return remoteBlogConfig.enabled;
    if (item.href === '#projects') return projectsConfig.enabled;
    return true;
  })
  .map((item, i) => ({ ...item, no: String(i + 1).padStart(3, '0'), other: false }));

export const heroNav = [
  ...sectionRows,
  {
    href: routesConfig.guestbook,
    no: i18n.sections.guestbook.no,
    title: i18n.hero.otherVolume.title,
    en: i18n.hero.otherVolume.en,
    other: true,
  },
];
