/**
 * Key points ("要点") for AI-related news items.
 *
 * The policy cards above the AI feed already show key points; news cards used
 * to show only a headline. This module pulls a few requirement sentences out
 * of an article body so every AI item can explain why it is relevant. It is
 * deliberately extractive (no model call) so the plugin stays standalone.
 */

import { htmlToText } from './ai-scan.js';

const AI_TERMS = /人工智能|大模型|智能体|智能化|智能矿山|智慧矿山|智能煤矿|智能装备|无人化|无人驾驶|机器人|算力|智算|机器学习|深度学习|数字孪生|(?<![A-Za-z])AI(?![A-Za-z])/i;
const ACTION = /加快|推进|推动|实施|建设|打造|培育|支持|鼓励|引导|强化|加强|完善|健全|提升|提高|开展|探索|布局|推广|应用|示范|攻关|突破|构建|建立|形成|实现|力争|确保|要求|提出|重点|任务|目标|部署|到\s*\d{4}\s*年|\d{4}\s*年/;
const NOISE = /责任编辑|来源[:：]|编辑[:：]|上一篇|下一篇|扫一扫|关注我们|版权所有|免责声明|点击查看|打印本页|关闭窗口|分享到|字体[:：]|原标题[:：]/;
const LEADING_INDEX = /^\s*(?:[（(]\s*[一二三四五六七八九十0-9]+\s*[)）]|[一二三四五六七八九十]+[、.．]|\d+\s*[、.．)）])\s*/;
const NAV_LEAD = /^(?:(?:首页|网站首页|新闻|新闻中心|通知公告|当前位置|您的位置|返回首页|返回|更多|政务公开|信息公开)[\s>»/:：-]*)+/;

/** Overlapping 2-character grams, used to anchor the article body to its title. */
function titleGrams(title) {
  const clean = String(title ?? '').replace(/[^\u4e00-\u9fa5A-Za-z0-9]/g, '');
  const grams = new Set();
  for (let index = 0; index + 2 <= clean.length; index += 1) grams.add(clean.slice(index, index + 2));
  return grams;
}

function tidy(sentence) {
  return sentence.replace(LEADING_INDEX, '').replace(/[\s\u3000]+/g, ' ').trim();
}

function clip(sentence, maxLength = 120) {
  if (sentence.length <= maxLength) return sentence;
  const head = sentence.slice(0, maxLength);
  const cut = Math.max(head.lastIndexOf('，'), head.lastIndexOf(','), head.lastIndexOf('；'), head.lastIndexOf(';'));
  return (cut >= 40 ? head.slice(0, cut) : head) + '…';
}

/**
 * Split a plain-text body into candidate sentences, dropping boilerplate.
 * @param text - plain text of the page
 * @returns candidate sentences
 */
export function splitSentences(text) {
  return String(text ?? '')
    .split(/(?<=[。！？!?；;])|\s{2,}/)
    .map(tidy)
    .filter((sentence) => sentence.length >= 8 && sentence.length <= 240 && !NOISE.test(sentence));
}

/**
 * Pick up to `maxPoints` sentences from an article's HTML.
 *
 * Sentences mentioning AI terms and requirement verbs rank higher; ties keep
 * document order, so the points read in the article's own sequence.
 * @param html - article page markup
 * @param options.title - headline, excluded from the points
 * @param options.maxPoints - upper bound (default 4)
 * @param options.htmlText - injectable text extractor for tests
 * @returns points as short excerpts
 */
export function extractPoints(html, { title = '', maxPoints = 4, htmlText = htmlToText } = {}) {
  const heading = tidy(String(title ?? ''));
  // Prefer <p> blocks: they skip navigation, sidebars and share widgets that
  // would otherwise glue themselves to the first sentence of the page.
  let blocks = [...String(html ?? '').matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)]
    .map((match) => splitSentences(htmlText(match[1])))
    .filter((sentences) => sentences.length > 0);
  if (blocks.flatMap((sentences) => sentences).length < 2) {
    blocks = [splitSentences(htmlText(html))];
  }
  // Portal pages often put "recommended reading" boxes above the article.
  // The body paragraph usually repeats part of the headline; start there.
  const grams = titleGrams(title);
  if (grams.size >= 2 && blocks.length > 1) {
    let anchor = -1;
    let anchorScore = 0;
    blocks.forEach((sentences, index) => {
      const text = sentences.join('');
      let score = 0;
      for (const gram of grams) if (text.includes(gram)) score += 1;
      if (score > anchorScore) { anchorScore = score; anchor = index; }
    });
    if (anchor > 0 && anchorScore >= 3) blocks = blocks.slice(anchor);
  }
  let sentences = blocks.flatMap((sentences) => sentences)
    .map((sentence) => sentence.replace(NAV_LEAD, '').trim())
    .filter((sentence) => sentence.length >= 8 && sentence !== heading);
  if (sentences.length === 0) return [];
  const scored = sentences.map((text, index) => {
    let score = 0;
    if (AI_TERMS.test(text)) score += 2;
    if (ACTION.test(text)) score += 1;
    if (/\d/.test(text)) score += 1;
    return { text, index, score };
  }).filter((entry) => entry.score > 0);
  const ranked = (scored.length > 0
    ? scored
    : sentences.map((text, index) => ({ text, index, score: 0 })))
    .slice()
    .sort((a, b) => b.score - a.score || a.index - b.index);
  // Drop duplicates before cutting to maxPoints, so a repeated sentence does
  // not consume a slot that another useful point could fill.
  const unique = [];
  const seen = new Set();
  for (const entry of ranked) {
    const fingerprint = entry.text.slice(0, 16);
    if (seen.has(fingerprint)) continue;
    seen.add(fingerprint);
    unique.push(entry);
    if (unique.length >= Math.max(1, maxPoints)) break;
  }
  return unique.sort((a, b) => a.index - b.index).map((entry) => clip(entry.text));
}
