import assert from 'node:assert/strict';
import test from 'node:test';

import {
  COMMUNITY_DOWNLOADS_SCHEMA,
  downloadsFor,
  metricsHref,
  normalizeCommunityDownloadsCatalog,
  observeGithubReleaseDownloads,
  recentReleaseDownloads,
} from '../src/shared/vexboard-community-downloads.mjs';

const subject = {
  subjectRef: 'subject.vexlife-prod',
  slug: 'vexlife-prod',
  repository: { url: 'https://github.com/VexGPT/VexLife-Prod' },
};

const rawCatalog = {
  schemaVersion: COMMUNITY_DOWNLOADS_SCHEMA,
  catalogRef: 'catalog.vexboard.community-downloads',
  subjects: [{
    subjectRef: 'subject.vexlife-prod',
    provider: 'GITHUB_RELEASE_ASSETS',
    platforms: [
      { platformRef: 'platform.macos', label: 'macOS' },
      { platformRef: 'platform.windows', label: 'Windows' },
    ],
    artifactRules: [
      { artifactRef: 'installer.macos.apple-silicon', platformRef: 'platform.macos', architecture: 'Apple Silicon', nameSuffix: '.dmg' },
      { artifactRef: 'installer.windows.x64', platformRef: 'platform.windows', architecture: 'x64', nameSuffix: '.exe' },
    ],
    channelRules: [
      { channelRef: 'channel.stable-release', label: 'Stable release', prerelease: false, tagPattern: '^v\\d+\\.\\d+\\.\\d+', versionLabel: 'TAG' },
      { channelRef: 'channel.preview', label: 'Preview', prerelease: true, versionLabel: 'TARGET_SHORT_SHA' },
    ],
  }],
};

const catalog = normalizeCommunityDownloadsCatalog(rawCatalog);
const config = downloadsFor(catalog, subject);
const shaA = 'a'.repeat(40);
const shaB = 'b'.repeat(40);
const shaC = 'c'.repeat(40);
const shaD = 'd'.repeat(40);

function release({ id, tag, target, published, prerelease, assets }) {
  return { id, tag_name: tag, target_commitish: target, published_at: published, prerelease, html_url: `https://github.com/x/y/releases/tag/${tag}`, assets };
}
function asset(id, name, count) {
  return { id, name, download_count: count, size: 123, browser_download_url: `https://example.invalid/${name}` };
}

test('catalog keeps Community downloads separate and subject-addressable', () => {
  assert.equal(catalog.schemaVersion, COMMUNITY_DOWNLOADS_SCHEMA);
  assert.equal(config.platforms.length, 2);
  assert.equal(downloadsFor(catalog, { subjectRef: 'subject.other' }), null);
  assert.equal(metricsHref(subject), 'metrics.html?subject=vexlife-prod&metric=downloads');
  assert.ok(Object.isFrozen(config.artifactRules));
});

test('only configured human installer artifacts count, grouped by release and platform', () => {
  const observed = observeGithubReleaseDownloads({
    subject,
    config,
    observedAt: '2026-12-01T02:00:00Z',
    releases: [
      release({
        id: 10, tag: `private-service-image-${shaA}`, target: shaA, published: '2026-12-01T01:00:00Z', prerelease: true,
        assets: [
          asset(101, 'VexLife-Preview-aaaaaaa-macOS-AppleSilicon.dmg', 7),
          asset(102, 'VexLife-Preview-aaaaaaa-macOS-AppleSilicon.dmg.sha256', 99),
          asset(103, 'VexLife-macOS-AppleSilicon.receipt.json', 99),
          asset(104, 'VexLife-Preview-aaaaaaa-Windows-x64.exe', 5),
        ],
      }),
    ],
  });
  assert.equal(observed.totalDownloads, 12);
  assert.equal(observed.trackedAssetCount, 2);
  assert.equal(observed.releases[0].versionLabel, 'aaaaaaa');
  assert.equal(observed.releases[0].channelLabel, 'Preview');
  assert.equal(observed.releases[0].platformDownloads['platform.macos'], 7);
  assert.equal(observed.releases[0].platformDownloads['platform.windows'], 5);
  assert.equal(observed.releases[0].assets.some((entry) => entry.name.endsWith('.sha256')), false);
});

test('stable releases use their tag while previews use their exact source identity', () => {
  const observed = observeGithubReleaseDownloads({
    subject,
    config,
    releases: [
      release({ id: 20, tag: 'v0.7.0', target: 'main', published: '2026-12-02T00:00:00Z', prerelease: false, assets: [asset(201, 'VexLife-0.7.0-macOS-AppleSilicon.dmg', 3)] }),
      release({ id: 19, tag: `private-service-image-${shaB}`, target: shaB, published: '2026-12-01T00:00:00Z', prerelease: true, assets: [asset(191, 'VexLife-Preview-bbbbbbb-macOS-AppleSilicon.dmg', 2)] }),
    ],
  });
  assert.deepEqual(observed.releases.map((entry) => [entry.versionLabel, entry.channelLabel]), [
    ['v0.7.0', 'Stable release'],
    ['bbbbbbb', 'Preview'],
  ]);
});

test('recent release projection is publication ordered and bounded to the requested last versions', () => {
  const observed = observeGithubReleaseDownloads({
    subject,
    config,
    releases: [
      release({ id: 1, tag: `private-service-image-${shaA}`, target: shaA, published: '2026-11-28T00:00:00Z', prerelease: true, assets: [asset(1, 'a.dmg', 1)] }),
      release({ id: 2, tag: `private-service-image-${shaB}`, target: shaB, published: '2026-11-29T00:00:00Z', prerelease: true, assets: [asset(2, 'b.dmg', 1)] }),
      release({ id: 3, tag: `private-service-image-${shaC}`, target: shaC, published: '2026-11-30T00:00:00Z', prerelease: true, assets: [asset(3, 'c.dmg', 1)] }),
      release({ id: 4, tag: `private-service-image-${shaD}`, target: shaD, published: '2026-12-01T00:00:00Z', prerelease: true, assets: [asset(4, 'd.dmg', 1)] }),
    ],
  });
  assert.deepEqual(recentReleaseDownloads(observed, 3).map((entry) => entry.versionLabel), ['ddddddd', 'ccccccc', 'bbbbbbb']);
});

test('support-only releases disappear from the download projection instead of pretending to be zero-build versions', () => {
  const observed = observeGithubReleaseDownloads({
    subject,
    config,
    releases: [release({ id: 30, tag: `private-service-image-${shaA}`, target: shaA, published: '2026-12-01T00:00:00Z', prerelease: true, assets: [asset(301, 'receipt.json', 7)] })],
  });
  assert.equal(observed.totalDownloads, 0);
  assert.equal(observed.trackedAssetCount, 0);
  assert.deepEqual(observed.releases, []);
});

test('same filename with a new asset id remains a distinct provider identity', () => {
  const observed = observeGithubReleaseDownloads({
    subject,
    config,
    releases: [
      release({ id: 40, tag: `private-service-image-${shaA}`, target: shaA, published: '2026-12-01T00:00:00Z', prerelease: true, assets: [asset(401, 'VexLife.dmg', 2)] }),
      release({ id: 41, tag: `private-service-image-${shaB}`, target: shaB, published: '2026-12-02T00:00:00Z', prerelease: true, assets: [asset(402, 'VexLife.dmg', 3)] }),
    ],
  });
  assert.deepEqual(observed.releases.flatMap((entry) => entry.assets.map((assetEntry) => assetEntry.assetRef)), ['github.release-asset.402', 'github.release-asset.401']);
});

// [VXG RealForever][VEXWORK][VEXBOARD][COMMUNITY][DOWNLOADS][TEST]
