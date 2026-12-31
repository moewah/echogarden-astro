// 周刊系列登记表（③ 页面级）：系列 ID ↔ 系列标题的唯一事实。
// —— 改这里：新增系列时登记一行、重命名系列时只改 title。
// —— 以下别动：文章 frontmatter 只填 series: <id>，分组 / 排序 / 呈现全在 utils/series.ts 构建期完成。
import type { SeriesConfig } from '@t/series';

export const seriesConfig: SeriesConfig = {
  // 每条一个系列：id 为 slug 风格（与文章 frontmatter 的 series 值一致，保持稳定不改）；
  // title 为展示名，出现在文章页「系列文章」层头（改名只动这一处）。
  // 联动面：文章填了未登记的 ID → 该篇降级不渲染系列条 + 构建 warn；
  //         同一 ID 仅一篇 → 不渲染（一篇不成系列）。
  // 降级：留空数组时全站不渲染系列条，既有文章零改动（不填虚构系列作示例）。
  //
  // 登记示例（注释形态，不生效）：
  // series: [
  //   { id: 'getting-started', title: '起步手记' }, // id 与文章 frontmatter 的 series 一致
  //   { id: 'ai-notes', title: 'AI 随记' },         // title 是唯一展示名，改名只动这里
  // ],
  series: [],
};
