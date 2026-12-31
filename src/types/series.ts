/** ③ 页面 / 周刊系列登记 */

/** 单个系列：ID 是稳定关联键，title 是展示名 */
export interface SeriesEntry {
  id: string;
  title: string;
}

/** 周刊系列登记表 */
export interface SeriesConfig {
  series: SeriesEntry[];
}
