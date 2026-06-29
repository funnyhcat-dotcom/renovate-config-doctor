# Demo

```bash
node bin/renovate-config-doctor.js examples/good --profile strict
```

Expected result: grade A.

```bash
node bin/renovate-config-doctor.js examples/bad --format markdown
```

Expected result: disabled config, missing extends/timezone/limits, risky automerge, and placeholder findings.
