# inventory.of=fulcrums

| case | title | rework | status | confidence |
|---|---|---|---|---|
| F01-rheuse-is-a-public-npm-package | remove the `"private": true` that declapract added | clean | confirmed by director | 85% |
| F02-acceptance-keyrack-lenient | source the acceptance keyrack `lenient`, not `strict` | clean | confirmed by director | 80% |
| F03-dpdm-cycles-in-react-native | how `test:lint:cycles` treats 80 cycles inside react-native / expo-router | dirty | settled by director: A, scoped | n/a |
| F04-platform-declared-as-dependencies-not-peers | leave the platform under `dependencies`, not `peerDependencies` | clean | best-guessed, awaits director | 75% |
| F05-dpdm-exclude-entries-as-package-segments | write excludes as `/react-native/`, not `/node_modules/react-native/`, so the practice check passes | clean | best-guessed, applied, awaits director | 85% |
