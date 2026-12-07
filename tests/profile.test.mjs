import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';

const root = new URL('../', import.meta.url);
const read = path => readFileSync(new URL(path, root), 'utf8');
const readme = read('README.md');
const ownSvgs = ['hero', 'hero-mobile', 'skills', 'footer', 'project-kit', 'project-skillpath'];

test('both hero variants carry the name, role, course and welcome line', () => {
  for (const asset of ['assets/hero.svg', 'assets/hero-mobile.svg']) {
    const svg = read(asset);
    assert.match(svg, />LUCAS GABRIEL \/ SOFTWARE DEVELOPMENT</);
    assert.match(svg, /Lucas Gabriel/);
    assert.match(svg, /Computer Programming Student · 12th year/);
    assert.match(svg, /Welcome to my GitHub!/);
    assert.doesNotMatch(svg, />LC \//);
  }
});

test('profile navigation resolves to the intended sections', () => {
  const headings = [...readme.matchAll(/^## (.+)$/gm)].map(match => match[1].toLowerCase().replaceAll(' ', '-'));
  const links = [...readme.matchAll(/href="#([^"]+)"/g)].map(match => match[1]);
  assert.equal(links.length, 5);
  for (const link of links) assert.ok(headings.includes(link), `Missing section: ${link}`);
});

test('all profile image references exist and SVGs contain no executable markup', () => {
  const assets = [...readme.matchAll(/(?:src|srcset)="(assets\/[^"]+)"/g)].map(match => match[1]);
  assert.ok(assets.length >= 10);
  for (const asset of assets) {
    const file = new URL(asset, root);
    assert.ok(existsSync(file), `Missing image: ${asset}`);
    const svg = readFileSync(file, 'utf8');
    assert.match(svg, /<svg\b/);
    assert.doesNotMatch(svg, /<script\b|<foreignObject\b|NaN|Infinity|undefined|on\w+=/i);
  }
});

test('projects lead the stack and secondary analytics remain expandable', () => {
  assert.ok(readme.indexOf('## Projects') < readme.indexOf('## Tech stack'));
  const details = readme.match(/<details>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(details);
  for (const asset of ['stats.svg', 'streak.svg', 'languages.svg', 'snake.svg']) {
    assert.ok(details.includes(asset), `${asset} must remain secondary`);
  }
});

test('only the Validation Kit and SkillPath are showcased, both as private', () => {
  assert.match(readme, /MyTeam × ERP Validation Kit/);
  assert.match(readme, /SkillPath[\s\S]*Apps for Good/);
  assert.match(readme, /Claude Code/);
  assert.match(readme, /Both repositories are private/);
  assert.doesNotMatch(readme, /LCE|Lead Search|github\.com\/lucaszz7\/(Kit-de-Validacao|Projeto-Apps)/i);
});

test('it is a GitHub profile, not a CV: location is only Portugal', () => {
  assert.match(readme, /Portugal/);
  const cvOnly = /Aveiro|Gafanha|Agrupamento|Excellence|Honou?r|top student|Quadro|\bB1\b|\bPAP\b|final-year|Qualifications Framework|Instagram/i;
  assert.doesNotMatch(readme, cvOnly);
  for (const asset of ownSvgs) assert.doesNotMatch(read(`assets/${asset}.svg`), cvOnly, asset);
});

test('identity and approved contacts are explicit', () => {
  assert.match(readme, /Lucas/);
  assert.match(readme, /Computer Programming student/);
  assert.match(readme, /lucas\.gb318@gmail\.com/);
  assert.match(readme, /vulgoelice/);
  assert.doesNotMatch(readme, /linkedin\.com|tel:|\[SEU|Full Stack Expert|years of professional experience|933/i);
});

test('public copy avoids em and en dashes', () => {
  assert.doesNotMatch(readme, /[–—]/);
  for (const asset of ownSvgs) assert.doesNotMatch(read(`assets/${asset}.svg`), /[–—]/, asset);
});
