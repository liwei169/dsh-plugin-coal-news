import test from 'node:test';
import assert from 'node:assert/strict';

import { hasAiEvidence, htmlToText } from '../src/ai-scan.js';

test('htmlToText drops scripts, styles and tags', () => {
  const html = '<html><head><style>.x{color:red}</style><script>var a="人工智能";</script></head><body><p>矿山安全 <b>人工智能</b> 行动</p></body></html>';
  const text = htmlToText(html);
  assert.equal(text, '矿山安全 人工智能 行动');
});

test('a body mentioning 人工智能 is AI-related', () => {
  const body = '实施“人工智能+矿山安全”行动，建设矿山安全高质量数据集和智能体群，建设矿山安全大模型智能辅助决策系统。';
  assert.equal(hasAiEvidence(body), true);
});

test('one passing mention of 智能化 alone is not enough', () => {
  assert.equal(hasAiEvidence('推进智能化建设，提升矿山安全水平。'), false);
});

test('several weak AI terms across the body count', () => {
  const body = '推进智能化建设，推广智能化装备，实现无人化作业，建设智能矿山。';
  assert.equal(hasAiEvidence(body), true);
});

test('empty text is not AI-related', () => {
  assert.equal(hasAiEvidence(''), false);
});
