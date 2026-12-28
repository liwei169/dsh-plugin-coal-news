import test from 'node:test';
import assert from 'node:assert/strict';
import { extractPoints, splitSentences } from '../src/ai-points.js';
import { createStore } from '../src/store.js';

test('extractPoints picks requirement sentences from paragraphs, in document order', () => {
  const html = `<div class="nav"><a>首页</a> 扫一扫关注我们</div>
  <div class="article">
    <p>一、总体要求</p>
    <p>到2027年，煤矿智能化建设取得明显进展，建成一批智能化示范煤矿。</p>
    <p>加快推动人工智能大模型在煤矿安全领域的应用，培育智能矿山试点项目。</p>
    <p>（三）强化智能装备推广应用，提升采掘工作面无人化作业水平。</p>
    <p>责任编辑：张三 来源：国家能源局</p>
  </div>`;
  const points = extractPoints(html, { title: '关于推进煤矿智能化建设的通知' });
  assert.equal(points.length, 3);
  assert.equal(points[0], '到2027年，煤矿智能化建设取得明显进展，建成一批智能化示范煤矿。');
  assert.equal(points[1], '加快推动人工智能大模型在煤矿安全领域的应用，培育智能矿山试点项目。');
  assert.equal(points[2], '强化智能装备推广应用，提升采掘工作面无人化作业水平。');
  assert.equal(points.some((p) => p.includes('责任编辑')), false);
});

test('extractPoints skips recommended-reading paragraphs above the article body', () => {
  const html = `<p>集团下属公司构建智慧矿山业务链，研发了多项软件平台。</p>
  <p>近日，曹家滩矿业公司荣获煤炭行业人工智能通识继续教育优秀组织单位。</p>
  <p>下一步，曹家滩矿业将持续推进智能化培训课件开发。</p>`;
  const points = extractPoints(html, { title: '曹家滩矿业荣获煤炭行业人工智能通识继续教育多项荣誉' });
  assert.equal(points.some((p) => p.includes('集团下属公司')), false);
  assert.equal(points.some((p) => p.includes('曹家滩矿业')), true);
});

test('extractPoints respects maxPoints and keeps no duplicates', () => {
  const html = `<p>推进人工智能应用。</p>
  <p>推进人工智能应用。</p>
  <p>加快大模型在煤矿场景落地，建设智能矿山。</p>
  <p>支持煤矿机器人研发与示范应用。</p>`;
  const points = extractPoints(html, { maxPoints: 2 });
  assert.equal(points.length, 2);
  assert.equal(new Set(points).size, points.length);
});

test('extractPoints falls back to whole text when a page has no paragraphs', () => {
  const html = `<div>首页 新闻</div><div>加快煤矿智能化建设，推动人工智能与煤炭产业深度融合。</div>`;
  const points = extractPoints(html);
  assert.equal(points.length, 1);
  assert.equal(points[0].startsWith('首页'), false);
});

test('extractPoints returns nothing for empty pages and clips long sentences', () => {
  assert.deepEqual(extractPoints('<div></div>'), []);
  const long = '加快' + '人工智能大模型在煤矿安全生产领域应用推广'.repeat(8) + '。';
  const points = extractPoints(`<p>${long}</p>`);
  assert.equal(points.length, 1);
  assert.equal(points[0].length <= 121, true);
  assert.equal(points[0].endsWith('…'), true);
});

test('splitSentences drops boilerplate and too-short fragments', () => {
  const sentences = splitSentences('推进人工智能应用。责任编辑：张三。扫一扫关注我们。到2030年，建成智能化煤矿。');
  assert.deepEqual(sentences, ['推进人工智能应用。', '到2030年，建成智能化煤矿。']);
});

test('store keeps points attached to an item once set', () => {
  const clock = { t: Date.parse('2026-12-28T10:00:00+08:00') };
  const store = createStore({ now: () => clock.t });
  store.register({ id: 'shccig', name: '陕煤集团', category: 'other' });
  store.ingest('shccig', [{ url: 'https://www.shccig.com/x/1', title: '智能化煤矿建设推进会召开', category: 'ai', publishedAt: '2026-12-28T09:00:00+08:00' }]);
  const [item] = store.feed({ categories: ['ai'] }).items;
  assert.equal(item.points, undefined);
  assert.equal(store.setPoints(item.id, ['加快智能化建设。']), true);
  assert.deepEqual(store.feed({ categories: ['ai'] }).items[0].points, ['加快智能化建设。']);
  assert.equal(store.setPoints('missing', []), false);
});
