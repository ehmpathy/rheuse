# F04 · platform packages declared as `dependencies`, not `peerDependencies`

## .the fork

the F03 verdict rests on one premise: `react-native`, `@react-native/*`, `expo-router` are platform peers the consumer supplies. in `package.json` they sit under `dependencies` (with `react`, `expo-*`, `react-native-gesture-handler`, `react-native-reanimated`), pre-extant on `origin/main`. so the premise is true by convention (every react-native app installs its own platform), not by the package contract.

- **A** — leave `dependencies` as is; the upgrade does not change rheuse's install contract
- **B** — move the platform packages to `peerDependencies` (+ `devDependencies` for local tests), so the contract says what F03 assumes

## .taken

A. B changes what a consumer must install — a public contract change, outside a declapract upgrade, and a release-note matter.

## .rework

clean. a `package.json` edit plus a lockfile refresh; no source change.

## .confidence

75%. why not higher: B is the usual shape for a react-native component library, and with `dependencies` a consumer whose platform version differs from `0.74.3` may install a second copy of react-native — which would make the excluded cycles ship after all.

## .where

`package.json` `dependencies`; relates to F03 and `.dpdmrc.yaml`.

## .verdict

awaits director.
