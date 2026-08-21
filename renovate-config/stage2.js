// Stage 2: same config with the version caps lifted.
// The existing PRs are updated to a newer version, which means new release notes,
// which is what exercises the "does the comment get updated?" path.
module.exports = {
  platform: 'github',
  repositories: ['altana-ai/renovate-changelogs-comment-demo'],
  requireConfig: 'optional',
  onboarding: false,
  // Keep the demo focused on the two dependencies that carry release notes.
  enabledManagers: ['npm'],
  changelogsLocation: 'comment',
};
