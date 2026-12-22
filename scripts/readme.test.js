const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const Pixel = require('../docs/render.js');
const config = require('../docs/config.json');

test('GitHub image URLs use the selected owner, repository and branch', () => {
  assert.equal(Pixel.githubAssetsUrl('alice', 'alice', 'main'),
    'https://raw.githubusercontent.com/alice/alice/main/assets');
  assert.equal(Pixel.githubAssetsUrl('alice', 'profile', 'feature/layout'),
    'https://raw.githubusercontent.com/alice/profile/feature/layout/assets');
  assert.equal(Pixel.githubAssetsUrl(' alice ', ' profile ', ''),
    'https://raw.githubusercontent.com/alice/profile/main/assets');
});

test('README paths match the generated SVG files and row heights', () => {
  const c = { ...config, widgets: ['hero', 'mini_stats', 'radar'], rowPlan: [1, 2] };
  const data = { repos: 1, stars: 2, followers: 3, langs: [['Python', 1]], latest: [], weeks: [] };
  const base = Pixel.githubAssetsUrl('alice', 'alice', 'main');
  const markdown = Pixel.generateMarkdown(c, { baseUrl: base });
  const files = Pixel.generateAssets(c, data);
  assert.deepEqual(files.map(f => f.name), c.widgets);
  for (const file of files) {
    assert.ok(markdown.includes(`${base}/${file.name}.svg`));
    assert.match(file.svg, /^<svg/);
  }
  const height = svg => svg.match(/^<svg[^>]*viewBox="0 0 900 ([\d.]+)"/)[1];
  assert.equal(height(files[1].svg), height(files[2].svg));
});

test('ZIP contains the assets directory and a valid directory record', () => {
  const zip = Buffer.from(Pixel.createAssetsZip([{ name: 'hero', svg: '<svg>✓</svg>' }]));
  assert.equal(zip.readUInt32LE(0), 0x04034b50);
  const filenameLength = zip.readUInt16LE(26);
  assert.equal(zip.toString('utf8', 30, 30 + filenameLength), 'assets/hero.svg');
  const dataLength = zip.readUInt32LE(18);
  assert.equal(zip.toString('utf8', 30 + filenameLength, 30 + filenameLength + dataLength), '<svg>✓</svg>');
  const end = zip.length - 22;
  assert.equal(zip.readUInt32LE(end), 0x06054b50);
  assert.equal(zip.readUInt16LE(end + 10), 1);
  assert.equal(zip.readUInt32LE(zip.readUInt32LE(end + 16)), 0x02014b50);
  const known = Buffer.from(Pixel.createAssetsZip([{ name: 'test', svg: '123456789' }]));
  assert.equal(known.readUInt32LE(14), 0xcbf43926);
});

test('editor defaults follow the profile and respect selected source settings', () => {
  const html = fs.readFileSync(require.resolve('../docs/index.html'), 'utf8');
  const functions = html.slice(html.indexOf('let mdOwnerEdited='), html.indexOf('async function presence()'));
  const elements = Object.fromEntries(
    ['mdOwner', 'mdRepo', 'mdMode', 'mdBranch', 'mdRawWrap', 'mdBranchWrap', 'mdCustomWrap',
      'mdCustom', 'mdHint', 'mdOut', 'copyMd', 'dlMd'].map(id => [id, { value: '', style: {} }])
  );
  elements.mdMode.value = 'raw';
  elements.mdBranch.value = 'main';
  const context = vm.createContext({
    $: id => elements[id], Pixel, c: { user: 'alice', widgets: ['hero'], rowPlan: [1] },
    location: { hostname: 'alice.github.io', pathname: '/studio/' },
    genMarkdown: (c, opts) => Pixel.generateMarkdown(c, opts)
  });
  vm.runInContext(functions + '\nupdateMd();', context);
  assert.equal(elements.mdRepo.value, 'studio');
  assert.match(elements.mdOut.value, /alice\/studio\/main\/assets\/hero\.svg/);
  elements.mdRepo.value = 'profile';
  elements.mdBranch.value = 'pages';
  vm.runInContext('mdRepoEdited=true;updateMd();', context);
  assert.match(elements.mdOut.value, /alice\/profile\/pages\/assets\/hero\.svg/);
  elements.mdMode.value = 'rel';
  vm.runInContext('updateMd();', context);
  assert.match(elements.mdOut.value, /\.\/assets\/hero\.svg/);
  elements.mdMode.value = 'custom';
  vm.runInContext('updateMd();', context);
  assert.equal(elements.copyMd.disabled, true);
  elements.mdCustom.value = 'https://example.com/images/';
  vm.runInContext('updateMd();', context);
  assert.match(elements.mdOut.value, /https:\/\/example\.com\/images\/hero\.svg/);
});
