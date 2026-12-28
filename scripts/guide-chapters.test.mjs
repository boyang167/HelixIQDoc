import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CHAPTER_META } from './guide-chapters.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const guideDir = path.join(root, 'content', 'guide');

test('前言加 16 章齐全，slug 与元数据一致', () => {
  const files = fs.readdirSync(guideDir).filter((name) => name.endsWith('.md')).sort();
  assert.equal(files.length, 17);
  assert.equal(CHAPTER_META.length, 16);
  assert.ok(files.includes('00-preface.md'));
  for (const meta of CHAPTER_META) {
    assert.ok(files.includes(`${meta.slug}.md`), `缺少 ${meta.slug}.md`);
    const text = fs.readFileSync(path.join(guideDir, `${meta.slug}.md`), 'utf8');
    assert.match(text, new RegExp(`slug: "${meta.slug}"`));
  }
});

test('前言和每一章都引用真实截图，且图片文件存在', () => {
  const files = fs.readdirSync(guideDir).filter((name) => name.endsWith('.md')).sort();
  const imageDir = path.join(root, 'public', 'guide-images');
  for (const file of files) {
    const text = fs.readFileSync(path.join(guideDir, file), 'utf8');
    const refs = [...text.matchAll(/!\[[^\]]*\]\(\/guide-images\/([^)]+)\)/g)].map((match) => match[1]);
    assert.ok(refs.length > 0, `${file} 缺少截图`);
    for (const name of refs) {
      assert.ok(fs.existsSync(path.join(imageDir, name)), `${file} 引用了不存在的图片 ${name}`);
    }
  }
});
