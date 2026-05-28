const test = require('node:test');
const assert = require('node:assert/strict');
const {
  generateChecklist,
  getTripTypeItems,
  getDestinationItems,
  getDurationItems
} = require('../src/services/aiChecklistService');

test('returns default set for unknown trip type', () => {
  const items = getTripTypeItems('custom');
  assert.deepEqual(items, ['ID proof']);
});

test('adds destination-specific beach items', () => {
  const items = getDestinationItems('Beach paradise');
  assert.ok(items.includes('Sunscreen'));
  assert.ok(items.includes('Swimwear'));
});

test('adds long-duration essentials', () => {
  const items = getDurationItems(10);
  assert.ok(items.includes('Backup documents'));
});

test('generateChecklist merges and deduplicates checklist items', async () => {
  const checklist = await generateChecklist({
    tripType: 'business',
    destination: 'International city',
    durationDays: 8
  });

  assert.ok(checklist.includes('Passport'));
  assert.ok(checklist.includes('Laptop'));
  assert.ok(checklist.includes('International roaming plan'));
  assert.ok(checklist.includes('Backup documents'));
  assert.equal(checklist.length, new Set(checklist).size);
});
