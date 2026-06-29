# renovate-config-doctor

[![CI](https://github.com/funnyhcat-dotcom/renovate-config-doctor/actions/workflows/ci.yml/badge.svg)](https://github.com/funnyhcat-dotcom/renovate-config-doctor/actions/workflows/ci.yml)
[![runtime](https://img.shields.io/badge/runtime-node%2018%2B-brightgreen)](https://nodejs.org/)
[![license](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

`renovate-config-doctor` is a zero-dependency CLI that audits Renovate configuration for practical dependency automation.

It checks for:

- `renovate.json` or `.github/renovate.json`
- recommended/base presets in `extends`
- timezone and schedule
- PR concurrent/hourly limits
- labels, reviewers, and assignees
- packageRules for grouping and ecosystem behavior
- risky broad automerge
- disabled Renovate config
- placeholder text
- strict-mode GitHub Actions and Docker handling hints

## Quick start

```bash
npx renovate-config-doctor . --profile strict --fail-on-warning
```

## CLI

```text
renovate-config-doctor <repo-dir> [options]

Options:
  --profile <basic|strict>       Audit profile (default: basic)
  --format <text|json|markdown>  Output format (default: text)
  --fail-on-error                Exit non-zero when errors are found
  --fail-on-warning              Exit non-zero on warnings or errors
```

## Why people use it

Renovate is powerful, but noisy defaults or broad automerge can overwhelm maintainers. This tool catches configuration gaps before dependency automation becomes a burden.

## Exit codes

- `0`: audit completed and passed selected failure mode
- `1`: audit completed but failed `--fail-on-error` or `--fail-on-warning`
- `2`: invalid CLI usage or unreadable path
