import test from 'node:test';
import assert from 'node:assert/strict';

import { AI_POLICIES, AI_POLICY_MAX_AGE_DAYS, getAiPolicies } from '../src/ai-policies.js';

const NOW = Date.parse('2026-12-28T12:00:00+08:00');

test('AI policy list is non-empty and well-formed', () => {
  assert.ok(AI_POLICIES.length >= 4, 'at least four recent official documents');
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

test('old policies are gone and the list is newest first', () => {
  const policies = getAiPolicies(NOW);
  assert.ok(policies.length >= 3);
  for (let i = 1; i < policies.length; i += 1) {
    assert.ok(Date.parse(policies[i - 1].date) >= Date.parse(policies[i].date), 'descending order');
  }
  const cutoff = NOW - AI_POLICY_MAX_AGE_DAYS * 86_400_000;
  for (const policy of policies) {
    assert.ok(Date.parse(policy.date) >= cutoff, `${policy.id} is recent`);
  }
  const titles = policies.map((policy) => policy.title).join('\n');
  assert.doesNotMatch(titles, /关于加快煤矿智能化发展的指导意见/);
  assert.doesNotMatch(titles, /煤矿智能化建设指南/);
  assert.match(titles, /国家矿山安全生产“十五五”规划/);
  assert.match(titles, /煤炭工业发展“十五五”规划/);
});

test('the mine-safety 15th plan is the newest entry and mentions AI+mine safety', () => {
  const policies = getAiPolicies(NOW);
  assert.equal(policies[0].id, 'mine-safety-15th-plan-2026');
  assert.equal(policies[0].date, '2026-12-23');
  const text = [policies[0].gist, ...policies[0].points].join('\n');
  assert.match(text, /人工智能\+矿山安全/);
  assert.match(text, /矿山安全大模型/);
});

test('a policy older than the window is hidden', () => {
  const later = Date.parse('2029-01-01T00:00:00+08:00');
  assert.equal(getAiPolicies(later).length, 0);
});
