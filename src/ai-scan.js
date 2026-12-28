/**
 * Detect AI-related official documents whose title says nothing about AI.
 *
 * Government notices often sit under a generic title such as "关于印发《…规划》
 * 的通知" while the text inside carries the AI requirements. Scanning the body
 * lets those documents reach the AI tab without changing how they are filed in
 * the other tabs.
 */

import { plainText } from './parse.js';

const TERMS = [
  /人工智能/g,
  /大模型/g,
  /AIGC/gi,
  /智能体/g,
  /机器学习/g,
  /深度学习/g,
  /数字孪生/g,
  /智算/g,
  /算力/g,
  /智能矿山/g,
  /智慧矿山/g,
  /智能煤矿/g,
  /煤矿智能化/g,
  /矿山智能化/g,
  /智能化/g,
  /智能感知/g,
  /智能决策/g,
  /智能控制/g,
  /智能装备/g,
  /机器人/g,
  /无人化/g,
  /无人驾驶/g,
  /自动驾驶/g,
  /(?<![A-Za-z])AI(?![A-Za-z])/gi,
];

const STRONG = /人工智能|大模型|AIGC|智能体|机器学习|深度学习|数字孪生|智算|机器视觉/i;

/** Strip scripts and markup, then decode entities, keeping readable text only. */
export function htmlToText(html) {
  const cleaned = String(html ?? '')
    .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[\s\S]*?<\/style>/gi, ' ');
  return plainText(cleaned);
}

/**
 * Whether a document body is about AI. A single strong term (人工智能/大模型/…)
 * is enough; weaker wording such as 智能化 needs several mentions across at
 * least two distinct term types.
 */
export function hasAiEvidence(text) {
  const content = String(text ?? '');
  if (content.length === 0) return false;
  const kinds = new Set();
  let total = 0;
  for (const term of TERMS) {
    term.lastIndex = 0;
    const matches = content.match(term);
    if (matches === null) continue;
    kinds.add(term.source);
    total += matches.length;
  }
  if (STRONG.test(content)) return total >= 1 && kinds.size >= 1;
  return total >= 4 && kinds.size >= 2;
}
