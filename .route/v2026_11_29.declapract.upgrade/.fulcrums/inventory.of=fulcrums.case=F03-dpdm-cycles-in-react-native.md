# F03 · how `test:lint:cycles` treats cycles inside react-native

## .the fork

`test:lint:cycles` walks `node_modules` by org policy (`.dpdmrc.yaml` `exclude: []`, `rule.forbid.dpdm-exclude-change`). in this repo it crashes on flow syntax in `react-native/index.js`; past the crash it would report 80 cycles, every one inside `react-native`, `@react-native`, or `expo-router`. rheuse's own `src/` has 0.

the rule's remedies for a prod-dep cycle are "fix the cycle" or "replace the dependency". neither applies: react-native is the platform this library targets.

- **A**: exclude `react-native`, `@react-native`, `expo-router` in `.dpdmrc.yaml`, each with a comment that cites the cycles. the rule forbids this for prod deps (blocker)
- **B**: scope `test:lint:cycles` to this repo's own modules for react-native repos (an upstream practice change); prod-dep cycles stay unchecked here
- **C**: keep the policy; `test:lint` stays red in this repo until dpdm parses flow and the react-native cycles are accepted some other way
- **D**: a declared policy exception for platform dependencies (react-native, expo) in the rule itself, then A with the exception cited

## .taken

none. each option either breaks a blocker rule or changes org policy, which is not the driver's call.

## .rework

dirty. any choice here sets policy for every react-native repo the practice serves, and a reversal means a second practice release.

## .driver lean, if asked

D, then A: the cycles live in the platform, are known upstream (react-native logs "Require cycle" warnings at runtime by design), and no consumer of rheuse can avoid them by any choice rheuse makes. plus the dpdm crash fix upstream either way.

## .where

`.dpdmrc.yaml`, `package.json` `test:lint:cycles`, stone 3.1, defect D3.

## .verdict

A, scoped, by the director (seed S1).

- `react-native`, `@react-native`, `expo-router` are platform peers the consumer supplies, so an exclude here ships no cycle to anyone
- each is excluded by its own package path in `.dpdmrc.yaml`; never `node_modules` whole; rheuse `src` stays checked
- carve-out: ehmpathy/rhachet-roles-ehmpathy#1620
