# renovate `changelogsLocation=comment` demo

Live demo repository for [renovatebot/renovate#45379](https://github.com/renovatebot/renovate/pull/45379),
which adds a `changelogsLocation` option so release notes can be posted as a PR comment
instead of being embedded in the PR body (and therefore in the squash commit message).

Everything here runs in public GitHub Actions, so reviewers can read the logs themselves:
[`.github/workflows/renovate-demo.yml`](.github/workflows/renovate-demo.yml).

## What is being run

The workflow checks out the feature branch (`altana-ai/renovate` @ `feat/changelogs-in-pr-comment`),
installs it, and runs `pnpm start` against this repository with `changelogsLocation: 'comment'`.
The renovate repository cache is persisted between runs with `actions/cache`, so successive runs
exercise the cached-comment path rather than starting from a clean cache every time.

## The two stages

`package.json` pins `prettier` and `zod` to older versions.

1. `stage1` caps both dependencies with `allowedVersions`, so renovate opens an update PR with
   release notes for only a couple of versions. The PR body carries a short pointer, and the
   release notes land in a `Release Notes` comment.
2. `stage2` lifts the caps. The existing PRs are updated to newer versions, so there are now more
   release notes than before. This is the case that shows whether the existing comment is updated
   in place (rather than duplicated or left stale).

Re-running the same stage twice shows the no-op path: the comment content is unchanged, so the
cached content hash matches and no comment API call is made.

## Token

The workflow prefers a `RENOVATE_TOKEN` repository secret and falls back to the built-in
`GITHUB_TOKEN`. The fallback can only push branches: GitHub refuses PR creation from
`GITHUB_TOKEN` unless "Allow GitHub Actions to create and approve pull requests" is enabled,
so a PAT with contents/pull-requests/issues write is the reliable option.

## Results

| Run | Config | Outcome |
|---|---|---|
| [32532774623](https://github.com/altana-ai/renovate-changelogs-comment-demo/actions/runs/32532774623) | stage1 | PRs [#6](https://github.com/altana-ai/renovate-changelogs-comment-demo/pull/6) / [#7](https://github.com/altana-ai/renovate-changelogs-comment-demo/pull/7) opened, release notes posted as a `Release Notes` comment, PR body carries only the pointer |
| [32532849187](https://github.com/altana-ai/renovate-changelogs-comment-demo/actions/runs/32532849187) | stage2 | same PRs updated to newer versions, `DEBUG: Comment updated` for both, the existing comment edited in place (no second comment) |
| [32532962465](https://github.com/altana-ai/renovate-changelogs-comment-demo/actions/runs/32532962465) | stage2 (repeat) | no comment log lines at all, the cached content hash in the repository cache short-circuits the call |

## Control repository

[altana-ai/renovate-changelogs-body-demo](https://github.com/altana-ai/renovate-changelogs-body-demo)
runs the same feature branch and the same fixture with `changelogsLocation` left at its default,
to show that the existing behaviour (release notes in the PR body, no comment) is unchanged.
