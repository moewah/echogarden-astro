// 秩序与回响 | EchoGarden | NEW
// Repository: https://github.com/moewah/echogarden-astro.git
// Copyright (c) EchoGarden (https://github.com/moewah/echogarden-astro)
// Licensed under MIT

import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

// 影辑：一个 md = 一个专辑，frontmatter 装 photos 数组。
// 照片仅 title + src 必填，其余元数据可选，模板按行渲染（不填不占位）。
// 日期（date）必填：索引页排序与 sitemap 的 lastmod 都依赖它，缺了会让该专辑页与
// /photos/ 列表页的 lastmod 一起退化成构建日（每次重建都变），故不设可选。
// src 双态：本地图（相对本 md 的路径，建议放同名单专辑目录）走构建压缩（siteConfig.images）；
// 远程 URL 字符串原样引用，不下载不压缩。
// 作者可选：照片级 → 专辑级 → 站点主人（siteConfig.profile.name）逐级回退，必有值。
// 散装照片归入 misc.md（固定 slug，索引置底）。
const albums = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/albums' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().optional(),
      author: z.string().optional(),
      date: z.coerce.date(),
      tags: z.array(z.string()).optional(),
      // 卷宗状态，两态：不填 = 封卷（成册即成历史，不再新增，只补错字与元数据）；
      // 填 true = 未封（还在收新照片）。默认取封卷，因为读者的默认期待是「这卷已经拍完了」——
      // 让持续生长的少数主动开口，比让所有旧卷主动封口更省心，也更不会漏。
      // 用布尔而非 status 枚举：只有两态就不该引入状态机，默认值本身承担「封卷」。
      // 文案不落内容层——展示走 i18n（photos.statusOpen / photos.statusSealed）。
      // 将来真出现第三态（如「封存待续」）再迁移到 status 枚举，届时补迁移脚本。
      open: z.boolean().optional().default(false),
      // 接触印样组织方式（持续生长卷的膨胀治理，2026-12-12）。
      // flat 平铺（默认，封卷册的主流形态）/ years 按年倒序分组。
      // latest（最近 N 帧渐进展开）曾实现后砍掉：分批折叠牵出锚点兜底与滚动对抗，
      // 成本超过价值——膨胀卷用 years 组织即可，不引入第三态。
      // 不填即 flat，既有影辑零改动。分组只改陈列：FIG 号、#fig-N 锚点、JSON-LD
      // 均按 photos[] 原序，不随分组重排。
      sheet: z
        .object({
          mode: z.enum(['flat', 'years']).default('flat'),
        })
        .optional(),
      photos: z
        .array(
          z.object({
            // title 是照片的题名（指认，短；卡片标题与灯箱标题共用）。
            title: z.string(),
            src: z.union([image(), z.string()]),
            author: z.string().optional(),
            // caption 是画面说明（一句话叙事，常显在标题下；首页高光也取这一条）。
            caption: z.string().optional(),
            time: z.coerce.date().optional(),
            location: z.string().optional(),
            tags: z.array(z.string()).optional(),
            highlight: z.boolean().optional(),
            cover: z.boolean().optional(),
          })
        )
        .min(1),
    }),
});

// 周刊：一个 md = 一期,frontmatter 装元数据。
// title 为纯标题;期号用 issue 字段(格式 '26-001',必填,展示文本由渲染层 i18n 生成)。
// description/cover/date/slug 必填;author/tags/updated 可选。
// slug：必填，frontmatter 显式控制 URL（/weekly/{slug}/）——URL 是契约，文件名只管管理。
// cover 双态同影辑:本地相对路径走构建压缩,远程 URL 原样。
const weekly = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/weekly',

  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      issue: z.string(),
      description: z.string(),
      slug: z.string(),
      // AI 辅助阅读按钮：默认启用（详情页始终渲染），不支持配置关闭。
      author: z.string().optional(),
      tags: z.array(z.string()).optional(),
      // 系列 ID：slug 风格，同一系列的多篇填入同一个 ID；留空 = 不属于任何系列。
      // 联动面：须在 seriesConfig.series 登记（ID ↔ 标题）；未登记时降级不渲染系列条并构建 warn，
      // 同一 ID 仅本篇时不渲染。展示名不写进文章，避免同 ID 多名漂移。
      series: z.string().regex(/^[a-z0-9-]+$/).optional(),
      cover: z.union([image(), z.string()]),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
    }),
});

export const collections = { albums, weekly };
