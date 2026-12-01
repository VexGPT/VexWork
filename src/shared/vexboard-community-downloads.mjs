// VexBoard Community / Downloads: read-only provider observations for Product distribution.
//
// Product/source owners define what counts as a human installer. VexBoard observes public provider
// counts and projects them; it does not turn downloads into users, installs, upgrades or lifecycle truth.

export const COMMUNITY_DOWNLOADS_SCHEMA = 'vexboard.community-downloads/v1';
export const DOWNLOAD_OBSERVATION_SCHEMA = 'vexboard.community-download-observation/v1';
export const DOWNLOAD_PROVIDERS = Object.freeze(['GITHUB_RELEASE_ASSETS']);
export const VERSION_LABEL_MODES = Object.freeze(['TAG', 'TARGET_SHORT_SHA']);

const REF = /^[a-z][a-z0-9-]*(?:\.[a-z0-9][a-z0-9-]*)+$/;
const GITHUB_REPO = /^https:\/\/github\.com\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)$/;
const FULL_SHA = /^[0-9a-f]{40}$/;

function fail(message) { throw new TypeError(`community downloads: ${message}`); }
function text(value, label) {
  if (typeof value !== 'string' || !value.trim()) fail(`${label} required`);
  return value.trim();
}
function ref(value, label, prefix) {
  const out = text(value, label);
  if (!REF.test(out)) fail(`${label} must be a dotted ref`);
  if (prefix && !out.startsWith(`${prefix}.`)) fail(`${label} must start with ${prefix}.`);
  return out;
}
function list(value, label) {
  if (value === undefined || value === null) return [];
  if (!Array.isArray(value)) fail(`${label} must be a list`);
  return value;
}
function freeze(value) {
  if (Array.isArray(value)) { value.forEach(freeze); return Object.freeze(value); }
  if (value && typeof value === 'object') { Object.values(value).forEach(freeze); return Object.freeze(value); }
  return value;
}
function unique(items, key, label) {
  const seen = new Set();
  for (const item of items) {
    if (seen.has(item[key])) fail(`duplicate ${label} ${item[key]}`);
    seen.add(item[key]);
  }
}

function normalizePlatform(input, label) {
  return {
    platformRef: ref(input?.platformRef, `${label} platformRef`, 'platform'),
    label: text(input?.label, `${label} label`),
  };
}

function normalizeArtifactRule(input, label, platforms) {
  const platformRef = ref(input?.platformRef, `${label} platformRef`, 'platform');
  if (!platforms.some((platform) => platform.platformRef === platformRef)) fail(`${label} refers to unknown ${platformRef}`);
  const nameSuffix = text(input?.nameSuffix, `${label} nameSuffix`);
  if (nameSuffix.includes('/') || nameSuffix.includes('\\')) fail(`${label} nameSuffix must be a filename suffix`);
  return {
    artifactRef: ref(input?.artifactRef, `${label} artifactRef`, 'installer'),
    platformRef,
    architecture: text(input?.architecture, `${label} architecture`),
    nameSuffix,
  };
}

function normalizeChannelRule(input, label) {
  const prerelease = input?.prerelease;
  if (typeof prerelease !== 'boolean') fail(`${label} prerelease must be boolean`);
  const versionLabel = text(input?.versionLabel, `${label} versionLabel`);
  if (!VERSION_LABEL_MODES.includes(versionLabel)) fail(`${label} versionLabel must be one of ${VERSION_LABEL_MODES.join(', ')}`);
  let tagPattern = null;
  if (input?.tagPattern !== undefined && input?.tagPattern !== null) {
    tagPattern = text(input.tagPattern, `${label} tagPattern`);
    try { new RegExp(tagPattern); } catch { fail(`${label} tagPattern must be a valid regex`); }
  }
  return {
    channelRef: ref(input?.channelRef, `${label} channelRef`, 'channel'),
    label: text(input?.label, `${label} label`),
    prerelease,
    tagPattern,
    versionLabel,
  };
}

function normalizeSubject(input, label) {
  const provider = text(input?.provider, `${label} provider`);
  if (!DOWNLOAD_PROVIDERS.includes(provider)) fail(`${label} provider must be one of ${DOWNLOAD_PROVIDERS.join(', ')}`);
  const platforms = list(input.platforms, `${label} platforms`).map((entry, i) => normalizePlatform(entry, `${label} platforms[${i}]`));
  if (!platforms.length) fail(`${label} needs at least one platform`);
  unique(platforms, 'platformRef', 'platformRef');
  const artifactRules = list(input.artifactRules, `${label} artifactRules`).map((entry, i) => normalizeArtifactRule(entry, `${label} artifactRules[${i}]`, platforms));
  unique(artifactRules, 'artifactRef', 'artifactRef');
  const channelRules = list(input.channelRules, `${label} channelRules`).map((entry, i) => normalizeChannelRule(entry, `${label} channelRules[${i}]`));
  unique(channelRules, 'channelRef', 'channelRef');
  return {
    subjectRef: ref(input.subjectRef, `${label} subjectRef`, 'subject'),
    provider,
    platforms,
    artifactRules,
    channelRules,
  };
}

export function normalizeCommunityDownloadsCatalog(input) {
  if (!input || input.schemaVersion !== COMMUNITY_DOWNLOADS_SCHEMA) fail(`schemaVersion must be ${COMMUNITY_DOWNLOADS_SCHEMA}`);
  const subjects = list(input.subjects, 'subjects').map((entry, i) => normalizeSubject(entry, `subjects[${i}]`));
  unique(subjects, 'subjectRef', 'subjectRef');
  return freeze({
    schemaVersion: COMMUNITY_DOWNLOADS_SCHEMA,
    catalogRef: ref(input.catalogRef, 'catalogRef', 'catalog'),
    subjects,
  });
}

export function downloadsFor(catalog, subject) {
  if (!subject?.subjectRef) return null;
  return catalog?.subjects?.find((entry) => entry.subjectRef === subject.subjectRef) ?? null;
}

export function metricsHref(subject, base = 'metrics.html') {
  if (!subject?.slug) fail('metricsHref needs a subject slug');
  return `${base}?subject=${encodeURIComponent(subject.slug)}&metric=downloads`;
}

function githubRepository(repositoryUrl) {
  const match = GITHUB_REPO.exec(String(repositoryUrl ?? ''));
  if (!match) fail(`repository url must be https://github.com/<owner>/<repo>: ${repositoryUrl}`);
  return { owner: match[1], repo: match[2].replace(/\.git$/, '') };
}

export async function fetchGithubReleases(repositoryUrl, { fetch: fetchImpl = globalThis.fetch, maxPages = 10 } = {}) {
  if (typeof fetchImpl !== 'function') fail('fetch implementation required');
  if (!Number.isInteger(maxPages) || maxPages < 1 || maxPages > 20) fail('maxPages must be an integer from 1 to 20');
  const repository = githubRepository(repositoryUrl);
  const releases = [];
  for (let page = 1; page <= maxPages; page += 1) {
    const url = `https://api.github.com/repos/${encodeURIComponent(repository.owner)}/${encodeURIComponent(repository.repo)}/releases?per_page=100&page=${page}`;
    const response = await fetchImpl(url, { headers: { Accept: 'application/vnd.github+json' }, cache: 'no-store' });
    if (!response?.ok) throw new Error(`GitHub Releases HTTP ${response?.status ?? 'unknown'}`);
    const batch = await response.json();
    if (!Array.isArray(batch)) throw new Error('GitHub Releases response was not a list');
    releases.push(...batch);
    if (batch.length < 100) return { releases, truncated: false };
  }
  return { releases, truncated: true };
}

function matchingArtifactRule(asset, config) {
  const matches = config.artifactRules.filter((rule) => String(asset?.name ?? '').endsWith(rule.nameSuffix));
  if (matches.length > 1) fail(`asset ${asset?.name ?? '(unnamed)'} matches more than one artifact rule`);
  return matches[0] ?? null;
}

function matchingChannelRule(release, config) {
  const matches = config.channelRules.filter((rule) => {
    if (release?.prerelease !== rule.prerelease) return false;
    return !rule.tagPattern || new RegExp(rule.tagPattern).test(String(release?.tag_name ?? ''));
  });
  if (matches.length > 1) fail(`release ${release?.tag_name ?? release?.id ?? '(unknown)'} matches more than one channel rule`);
  return matches[0] ?? null;
}

function versionLabel(release, channel) {
  if (channel?.versionLabel === 'TAG') return String(release.tag_name ?? 'release');
  if (channel?.versionLabel === 'TARGET_SHORT_SHA') {
    const target = String(release.target_commitish ?? '').toLowerCase();
    if (FULL_SHA.test(target)) return target.slice(0, 7);
    const fromTag = /([0-9a-f]{40})$/i.exec(String(release.tag_name ?? ''))?.[1]?.toLowerCase();
    if (fromTag) return fromTag.slice(0, 7);
  }
  return String(release.tag_name ?? release.name ?? release.id ?? 'release');
}

function assetObservation(asset, rule) {
  const count = Number(asset?.download_count);
  if (!Number.isInteger(count) || count < 0) fail(`asset ${asset?.name ?? '(unnamed)'} download_count must be a non-negative integer`);
  return {
    assetRef: `github.release-asset.${asset.id}`,
    assetId: Number(asset.id),
    artifactRef: rule.artifactRef,
    platformRef: rule.platformRef,
    architecture: rule.architecture,
    name: String(asset.name),
    downloadCount: count,
    bytes: Number.isFinite(Number(asset.size)) ? Number(asset.size) : null,
    url: asset.browser_download_url ?? null,
  };
}

export function observeGithubReleaseDownloads({ subject, config, releases, observedAt = new Date().toISOString(), truncated = false }) {
  if (!subject?.subjectRef || !subject?.repository?.url) fail('observation needs a subject with subjectRef and repository.url');
  if (!config || config.provider !== 'GITHUB_RELEASE_ASSETS') fail('observation needs GITHUB_RELEASE_ASSETS config');
  if (!Array.isArray(releases)) fail('observation releases must be a list');
  const normalizedReleases = [];
  for (const release of releases) {
    const assets = [];
    for (const asset of Array.isArray(release?.assets) ? release.assets : []) {
      const rule = matchingArtifactRule(asset, config);
      if (rule) assets.push(assetObservation(asset, rule));
    }
    if (!assets.length) continue;
    const channel = matchingChannelRule(release, config);
    const platformDownloads = Object.fromEntries(config.platforms.map((platform) => [
      platform.platformRef,
      assets.filter((asset) => asset.platformRef === platform.platformRef).reduce((sum, asset) => sum + asset.downloadCount, 0),
    ]));
    normalizedReleases.push({
      releaseRef: `github.release.${release.id}`,
      releaseId: Number(release.id),
      tag: String(release.tag_name ?? ''),
      name: release.name ?? null,
      channelRef: channel?.channelRef ?? 'channel.release',
      channelLabel: channel?.label ?? 'Release',
      versionLabel: versionLabel(release, channel),
      targetRevision: release.target_commitish ?? null,
      publishedAt: release.published_at ?? release.created_at ?? null,
      url: release.html_url ?? null,
      prerelease: release.prerelease === true,
      assets,
      platformDownloads,
      totalDownloads: assets.reduce((sum, asset) => sum + asset.downloadCount, 0),
    });
  }
  normalizedReleases.sort((a, b) => String(b.publishedAt ?? '').localeCompare(String(a.publishedAt ?? '')) || b.releaseId - a.releaseId);
  return freeze({
    schemaVersion: DOWNLOAD_OBSERVATION_SCHEMA,
    subjectRef: subject.subjectRef,
    provider: config.provider,
    observedAt: String(observedAt),
    truncated: truncated === true,
    totalDownloads: normalizedReleases.reduce((sum, release) => sum + release.totalDownloads, 0),
    trackedAssetCount: normalizedReleases.reduce((sum, release) => sum + release.assets.length, 0),
    releases: normalizedReleases,
  });
}

export function recentReleaseDownloads(observation, limit = 3) {
  const count = Number(limit);
  if (!Number.isInteger(count) || count < 0) fail('recent release limit must be a non-negative integer');
  return (observation?.releases ?? []).slice(0, count);
}

// [VXG RealForever][VEXWORK][VEXBOARD][COMMUNITY][DOWNLOADS]
