## what

upgrade rheuse to the current `declapract-typescript-ehmpathy` (0.51.1) practices:

- eslint + prettier → biome · ts-jest → `@swc/jest` · jest 29 → 30
- typescript 5.4 → 7 · `@tsconfig/strictest` + `@tsconfig/node20` · `@/` alias via `tsc-alias`
- npm → pnpm · `@ehmpathy/error-fns` → `helpful-errors`
- new gates: dpdm cycle check, depcheck, keyrack test harness, please-release

## repairs the practices needed for a react-native library

- `.tsx` importers of `@ehmpathy/error-fns` rewritten; `export type` for a type re-export (`isolatedModules`)
- `tsconfig.build.json` includes `src/**/*.tsx` — without it `PrimitiveModal` silently dropped out of `dist/`. clamp: `blackbox/dist.acceptance.test.ts`
- jest `moduleFileExtensions` gains `jsx`, `tsx`. clamp: `src/primitives/Primitive.test.ts`
- acceptance keyrack `lenient`, as the integration suite is
- unused `eslint-plugin-react*`, `ts-node` removed (depcheck)
- dpdm entry glob widened to `src/**/!(*.test).{ts,tsx}`
- `"private": true` removed — rheuse is a published npm package

## why `.dpdmrc.yaml` excludes react-native, @react-native, expo-router

these are **platform peers**: the consumer's app supplies react native and expo-router, so a cycle inside them ships from the platform, never from rheuse. dpdm also crashes on react native's flow sources (`import typeof`). each is excluded by its own package path — never `node_modules` whole — and rheuse `src` plus every other dependency stays checked (670 files, 0 cycles).

carve-out: ehmpathy/rhachet-roles-ehmpathy#1620, which carries the platform-peer exception into `rule.forbid.dpdm-exclude-change`.

entries omit the `node_modules` prefix (`/react-native/`) because the practice's `.dpdmrc.yaml` check rejects, and its fix strips, any entry that contains that text; same scope either way.

## verification

types · format · lint (biome, dpdm, depcheck) · unit (3 suites, 11) · acceptance (1 suite, 2) · build — all green locally.
