<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Changelog

Maintain `CHANGELOG.md` in [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) format.

- Add user-facing changes under the `## [Unreleased]` heading as they are made, grouped under `### Added`, `### Changed`, `### Fixed`, `### Removed`, or `### Security`.
- On release, move the `[Unreleased]` entries into a new version section with the release date and leave `[Unreleased]` in place (empty or with new entries).
- Update the comparison and release links at the bottom of the file when adding a new version.
- Do not log internal-only chores (formatting, dependency bumps without behavior changes) unless they affect users.
- Keep entries concise and written from the user's perspective.

The auto-generated `BEGIN:nextjs-agent-rules` and `BEGIN:nextjs-agent-upgrade` blocks above are managed by `next dev`; do not remove or rewrite them. Add project-specific instructions only outside those blocks.
