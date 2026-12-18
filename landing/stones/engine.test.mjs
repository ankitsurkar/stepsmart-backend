import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import ts from 'typescript';

// Run the TypeScript engine with the existing compiler, without a new test dependency.
const moduleUrl = (source) => 'data:text/javascript;base64,' + Buffer.from(ts.transpileModule(source, {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
}).outputText).toString('base64');
const contentUrl = moduleUrl(await readFile(new URL('./content.ts', import.meta.url), 'utf8'));
const engineSource = await readFile(new URL('./engine.ts', import.meta.url), 'utf8');
const { fresh, roll, answer, shortlist, valid, load, key } = await import(moduleUrl(engineSource.replace('"./content"', JSON.stringify(contentUrl))));
const { questions } = await import(contentUrl);
const all = (value) => Object.fromEntries(questions.map(q => [q.id, value]));
const ids = (answers, stage = 'mixed_unknown') => shortlist(answers, stage).map(q => q.id);

test('stage priorities and prerequisite substitutions match the original game', () => {
  assert.deepEqual(ids(all('not_yet'), 'few_no_screens'), ['D1', 'E1', 'P2']);
  assert.deepEqual(ids(all('not_yet'), 'interview_no_progress'), ['C1', 'E1', 'V4']);
  assert.deepEqual(ids({...all('yes'), V1:'not_yet', V2:'partly', V3:'not_yet'}), ['V1']);
  assert.ok(ids({...all('yes'), D1:'partly', P3:'not_yet'}).includes('P3'));
});

test('unknown prerequisites prompt discovery; supported answers yield no actions', () => {
  assert.deepEqual(ids({...all('yes'), E1:'unknown', E2:'not_yet'}), ['E1']);
  assert.equal(ids(all('unknown')).length, 3);
  assert.deepEqual(ids(all('yes')), []);
  assert.deepEqual(ids({}), []);
});

test('bonus occurs once and all five layers finish even with repeated random values', () => {
  let game = roll(fresh, () => 0.999);
  assert.equal(game.current, null);
  for (let i = 0; i < 5; i++) {
    game = roll(game, () => 0);
    assert.equal(game.current, i * 4);
    for (let j = 0; j < 4; j++) game = answer(game, 'partly');
  }
  assert.deepEqual(game.rolls, [6,1,2,3,4,5]);
  assert.equal(game.view, 'results');
  assert.equal(valid(JSON.parse(JSON.stringify(game))), true);
  assert.equal(roll(game), game);
});

test('editing a prior answer resumes the unfinished layer', () => {
  let game = roll(fresh, () => 0);
  for (let i = 0; i < 4; i++) game = answer(game, 'yes');
  game = roll(game, () => 0);
  assert.equal(answer({...game, current:1}, 'unknown').current, 4);
  assert.equal(answer(fresh, 'yes'), fresh);
});

test('invalid saved data is rejected and unavailable storage falls back safely', () => {
  for (const game of [null, {}, {...fresh, rolls:[1,1]}, {...fresh, stage:'bad'}, {...fresh, answers:{D1:'yes'}}, {...fresh, current:99}, {...fresh, view:'results'}]) {
    assert.ok(!valid(game));
  }
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  try {
    const game = answer(roll(fresh, () => 0), 'partly');
    Object.defineProperty(globalThis, 'localStorage', {configurable:true, value:{getItem: name => name === key ? JSON.stringify(game) : null}});
    assert.deepEqual(load(), game);
    globalThis.localStorage.getItem = () => '{broken';
    assert.equal(load(), fresh);
    globalThis.localStorage.getItem = () => { throw new Error('Storage denied'); };
    assert.equal(load(), fresh);
  } finally {
    if (descriptor) Object.defineProperty(globalThis, 'localStorage', descriptor);
    else delete globalThis.localStorage;
  }
});
