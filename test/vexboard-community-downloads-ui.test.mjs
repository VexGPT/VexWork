import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const projects = fs.readFileSync(new URL('../vexboard/projects.html', import.meta.url), 'utf8');
const projects = fs.readFileSync(new URL('../vexboard/projects.html', import.meta.url), 'utf8');
const metrics = fs.readFileSync(new URL('../vexboard/metrics.html', import.meta.url), 'utf8');
const rawConfig = JSON.parse(fs.readFileSync(new URL('../projects/vexboard/community/downloads.json', import.meta.url), 'utf8'));

function inlineModule(source) {
  return source.match(/<script type="module">\s*([\s\S]*?)<\/script>/)?.[1] ?? '';
}

test('Community downloads config keeps VexLife platform visibility explicit without inventing Windows artifacts', () => {
  const config = rawConfig.subjects.find((entry) => entry.subjectRef === 'subject.vexlife-prod');
  assert.ok(config);
  assert.deepEqual(config.platforms.map((platform) => platform.label), ['macOS', 'Windows']);
  assert.equal(config.artifactRules.some((rule) => rule.platformRef === 'platform.macos' && rule.nameSuffix === '.dmg'), true);
  assert.equal(config.artifactRules.some((rule) => rule.platformRef === 'platform.windows'), false, 'Windows stays visible as no build yet until a real Product artifact earns classification');
});

test('Projects keeps Community downloads on the Product side and shows only the three most recent release rows', () => {
  assert.match(projects, /h\('div', \{ class: 'label' \}, 'Community'\)/);
  assert.match(projects, /Downloads\.recentReleaseDownloads\(observation, 3\)/);
  assert.match(projects, /GitHub asset downloads · not unique people, installs or upgrades\./);
  assert.match(projects, /No downloadable Product builds are configured for this subject yet\./);
  assert.match(projects, /Downloads\.metricsHref\(subject, '\.\/metrics\.html'\)/);
  assert.doesNotMatch(projects, /DOWNLOADS.*buildFor|buildFor.*DOWNLOADS/i, 'Community downloads remain separate from Screen Lens build pointers');
});

test('Projects keeps Community downloads on the Product side and shows only the three most recent release rows', () => {
  assert.match(projects, /h\\('div', \\{ class: 'label' \\}, 'Community'\\)/);
  assert.match(projects, /Downloads\\.recentReleaseDownloads\\(observation, 3\\)/);
  assert.match(projects, /GitHub asset downloads · not unique people, installs or upgrades\\./);
  assert.match(projects, /No downloadable Product builds are configured for this subject yet\\./);
  assert.match(projects, /Downloads\\.metricsHref\\(subject, '\\.\\/metrics\\.html'\\)/);
  assert.doesNotMatch(projects, /DOWNLOADS.*buildFor|buildFor.*DOWNLOADS/i, 'Community downloads remain separate from Screen Lens build pointers');
});

test('metrics page is a generic read-only subject route with explicit privacy and empty-state language', () => {
  assert.match(metrics, /Community-facing distribution observations/);
  assert.match(metrics, /unique people, installations or upgrades/);
  assert.match(metrics, /No downloadable builds yet/);
  assert.match(metrics, /metric=downloads|params\.get\('metric'\)/);
  assert.match(metrics, /Downloads\.fetchGithubReleases\(subject\.repository\.url/);
  assert.match(metrics, /Downloads\.observeGithubReleaseDownloads/);
  assert.match(metrics, /No published installer for this platform in this release/);
  assert.doesNotMatch(metrics, /method:\s*['"](POST|PUT|PATCH|DELETE)/);
  assert.doesNotMatch(metrics, /localStorage\.setItem|sessionStorage\.setItem/);
});

test('metrics browser module imports only shared browser-safe modules', () => {
  const source = inlineModule(metrics);
  assert.match(source, /src\/shared\/vexboard-lens-catalog\.mjs/);
  assert.match(source, /src\/shared\/vexboard-community-downloads\.mjs/);
  assert.doesNotMatch(source, /src\/core\//);
  assert.doesNotMatch(source, /node:/);
});

// [VXG RealForever][VEXWORK][VEXBOARD][COMMUNITY][DOWNLOADS][UI][TEST]
