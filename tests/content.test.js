// Run with: node --test tests/content.test.js
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const source = ['topic-content.js', 'script.js'].map(file => fs.readFileSync(path.join(root, file), 'utf8')).join('\n');
const context = { document: { readyState: 'loading', addEventListener() {} } };
vm.createContext(context);
vm.runInContext(source + '\nglobalThis.testGuide = { topics, newTopics, topicEnrichment, findTopicId, resolveRelatedId, calculateSearchScore, getCategoryMatches, escapeHTML };', context);
const guide = context.testGuide;

test('each lesson has all content fields and resolvable related topics', () => {
  for (const [id, topic] of Object.entries(guide.topics)) {
    for (const field of ['title', 'category', 'icon', 'keywords', 'quickAnswer', 'howItWorks', 'whyItMatters', 'example', 'deepDive', 'keyPoints', 'related']) {
      assert.ok(topic[field] && (!Array.isArray(topic[field]) || topic[field].length), `${id}: missing ${field}`);
    }
    for (const related of topic.related) assert.ok(guide.resolveRelatedId(related), `${id}: unresolved related topic ${related}`);
  }
});

test('new and enriched lessons are present', () => {
  assert.ok(Object.keys(guide.newTopics).length >= 13);
  assert.ok(Object.keys(guide.topicEnrichment).length >= 11);
  for (const id of Object.keys(guide.topicEnrichment)) assert.ok(guide.topics[id], `unknown enriched topic: ${id}`);
  for (const id of Object.keys(guide.newTopics)) assert.ok(guide.topics[id], `unknown new topic: ${id}`);
});

test('common aliases, new topics, and categories resolve', () => {
  for (const [query, id] of [['databases', 'database'], ['wi fi', 'wifi'], ['servers', 'computer-server'], ['passkeys', 'passkeys'], ['linux', 'linux']]) {
    assert.equal(guide.findTopicId(query), id);
  }
  for (const category of ['Computers', 'Operating Systems', 'Internet & Networking', 'Programming & Data', 'Artificial Intelligence', 'Cybersecurity']) {
    assert.ok(guide.getCategoryMatches(category).length > 0, `empty category: ${category}`);
  }
  assert.ok(guide.calculateSearchScore('passkeys', guide.topics.passkeys, 'passkey') > 0);
});

test('rendered text escapes HTML metacharacters', () => {
  assert.equal(guide.escapeHTML('<img src=x onerror="test">'), '&lt;img src=x onerror=&quot;test&quot;&gt;');
});
