import type { PlanRecord, TechnicalArticle } from '../types/speedlab.ts';

export function formatYuan(value: number | null | undefined): string {
  if (typeof value !== 'number' || !Number.isFinite(value) || value <= 0) {
    return '官网实时弹性';
  }
  const rounded = Math.round(value * 100) / 100;
  return Number.isInteger(rounded) ? `${rounded} 元` : `${rounded.toFixed(2)} 元`;
}

export function formatMonthlyStart(value: number | null | undefined): string {
  if (typeof value !== 'number' || !Number.isFinite(value) || value <= 0) {
    return '官网实时弹性';
  }
  return `${formatYuan(value)}/月起`;
}

export function formatUnitGb(value: number | null | undefined): string {
  if (typeof value !== 'number' || !Number.isFinite(value) || value <= 0) {
    return '官网实时浮动';
  }
  return `${value.toFixed(2)} 元/GB`;
}

export function formatPlanPeriod(period: PlanRecord['period']): string {
  if (period === 'month') return '按月订阅';
  if (period === 'year') return '年度订阅';
  return '一次性按量包';
}

export function formatDataReset(dataPeriod: PlanRecord['data_period']): string {
  if (dataPeriod === 'monthly_reset') return '每月定期重置';
  if (dataPeriod === 'annual_total') return '整年共享总量';
  return '长期有效不限时';
}

export function getShortTopicLabel(slug: string, fallbackTitle: string): string {
  const map: Record<string, string> = {
    budget: '便宜月付优选',
    annual: '年付性价比',
    iepl: 'IEPL 专线稳态',
    'non-expiring': '不限时流量包',
    'high-traffic': '高速大流量',
    veteran: '老牌稳健交付',
    trojan: 'VLESS / Trojan',
    backup: '主备双线容灾',
  };
  return map[slug] ?? fallbackTitle.slice(0, 8);
}

export function countPureBodyHanzi(doc: TechnicalArticle): number {
  const chunks: string[] = [doc.summary, doc.core_takeaway];
  for (const sec of doc.sections) {
    chunks.push(sec.heading, ...sec.paragraphs, ...sec.bullets);
  }
  const joined = chunks.join('');
  const hits = joined.match(/[\u4e00-\u9fff]/g);
  return hits ? hits.length : 0;
}

export function countAllHanzi(doc: TechnicalArticle): number {
  const full = flattenFullArticleText(doc);
  const hits = full.match(/[\u4e00-\u9fff]/g);
  return hits ? hits.length : 0;
}

export function flattenFullArticleText(doc: TechnicalArticle): string {
  const chunks: string[] = [doc.title, doc.category, doc.summary, doc.core_takeaway];
  for (const sec of doc.sections) {
    chunks.push(sec.heading, ...sec.paragraphs, ...sec.bullets);
  }
  if (doc.comparisonTable) {
    chunks.push(doc.comparisonTable.title, ...doc.comparisonTable.headers);
    for (const row of doc.comparisonTable.rows) {
      chunks.push(...row);
    }
  }
  for (const item of doc.faq) {
    chunks.push(item.q, item.a);
  }
  return chunks.join('\n');
}
