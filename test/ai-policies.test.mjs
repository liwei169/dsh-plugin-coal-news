import test from 'node:test';
import assert from 'node:assert/strict';

import { AI_POLICIES } from '../src/ai-policies.js';

test('AI policy list is non-empty and well-formed', () => {
  assert.ok(AI_POLICIES.length >= 7, 'at least seven official documents');
  const ids = new Set();
  for (const policy of AI_POLICIES) {
    assert.ok(policy.id && !ids.has(policy.id), `unique id ${policy.id}`);
    ids.add(policy.id);
    assert.ok(policy.title.length > 5, `title for ${policy.id}`);
    assert.ok(policy.issuer.length > 1, `issuer for ${policy.id}`);
    assert.ok(policy.gist.length > 5, `gist for ${policy.id}`);
    assert.match(policy.url, /^https:\/\/(www\.)?(gov\.cn|nea\.gov\.cn|chinamine-safety\.gov\.cn)\//);
    assert.match(policy.date, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(Array.isArray(policy.points) && policy.points.length >= 2, `points for ${policy.id}`);
  }
});

test('the AI policy list covers core coal-AI planning documents', () => {
  const titles = AI_POLICIES.map((policy) => policy.title).join('\n');
  assert.match(titles, /关于加快煤矿智能化发展的指导意见/);
  assert.match(titles, /煤矿智能化建设指南/);
  assert.match(titles, /人工智能\+/);
  assert.match(titles, /煤炭工业发展“十五五”规划/);
});

test('the newest national plan points mention a coal-specific model and pilot mines', () => {
  const plan = AI_POLICIES.find((policy) => policy.id === 'coal-15th-plan-2026');
  assert.ok(plan !== undefined);
  const text = [plan.gist, ...plan.points].join('\n');
  assert.match(text, /专用大模型/);
  assert.match(text, /试点煤矿/);
});
