// Stage 1: cap both dependencies a few patch releases above the pinned version,
// so the first run opens a PR with a small set of release notes.
module.exports = {
  platform: 'github',
  repositories: ['altana-ai/renovate-changelogs-comment-demo'],
  requireConfig: 'optional',
  onboarding: false,
  changelogsLocation: 'comment',
  packageRules: [
    { matchPackageNames: ['prettier'], allowedVersions: '<=3.9.3' },
    { matchPackageNames: ['zod'], allowedVersions: '<=4.3.3' },
  ],
};
