import type { APIRoute } from 'astro';
import {
  allTwentyFourArticles,
  rawTopics,
} from '../lib/catalog-store.ts';
import { evaluatedCatalog, getComparePairs } from '../lib/ranking-engine.ts';

export const GET: APIRoute = () => {
  const brandItems = evaluatedCatalog.map((e) => ({
    title: `#${e.effectiveRank} ${e.provider.name} 2027 实测评测`,
    kind: '机场评测',
    url: `/reviews/${e.provider.slug}/`,
    summary: e.provider.plans_summary,
    keywords: `${e.provider.name} ${e.provider.slug} ${e.provider.promo_code} ${e.provider.line_type_raw} ${e.provider.protocols.join(' ')}`,
  }));

  const topicItems = rawTopics.map((t) => ({
    title: t.title,
    kind: '场景专题',
    url: `/recommend/${t.slug}/`,
    summary: t.summary,
    keywords: t.target_keywords.join(' '),
  }));

  const compareItems = getComparePairs().map((p) => ({
    title: `${p.left.provider.name} vs ${p.right.provider.name} 2027 对比`,
    kind: '1v1 对比',
    url: `/compare/${p.pairSlug}/`,
    summary: `${p.left.provider.name}（${p.left.lineLabel}）对比 ${p.right.provider.name}（${p.right.lineLabel}）`,
    keywords: `${p.left.provider.name} ${p.right.provider.name}`,
  }));

  const articleItems = allTwentyFourArticles.map((art) => ({
    title: art.doc.title,
    kind: art.group,
    url: art.route,
    summary: art.doc.summary,
    keywords: `${art.doc.category} ${art.doc.target_keywords.join(' ')}`,
  }));

  return new Response(
    JSON.stringify([...brandItems, ...topicItems, ...compareItems, ...articleItems]),
    {
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
      },
    },
  );
};
