# F05 · dpdm exclude entries written as package segments, not `/node_modules/<pkg>/`

## .the fork

the practice check (`declapract-typescript-ehmpathy` `lint/best-practice/.dpdmrc.yaml.declapract.ts`) fails any exclude entry whose text contains `node_modules`, and its fix strips such entries. it tests text inclusion, so it cannot tell `/node_modules/react-native/` (one package) from `node_modules` (the whole tree).

- **A** — write each entry as its own slash-bound segment: `/react-native/`, `/@react-native/`, `/expo-router/`
- **B** — keep `/node_modules/<pkg>/` and accept a red practice check, plus a strip on the next `declapract apply`, until upstream learns the carve-out

## .taken

A. same scope, proven: dpdm walks `[670/670]` files either way, 0 cycles. the practice check passes, so the next upgrade keeps the entries. the `.dpdmrc.yaml` header says why the prefix is absent.

## .rework

clean. three strings in one file.

## .confidence

85%. why not higher: a reader may see the absent prefix as a dodge of the check. the header comment names the reason in the open, and the upstream fix (teach the check the carve-out) is caught in the declapract dream.

## .where

`.dpdmrc.yaml` `exclude`; relates to F03.

## .verdict

awaits director.
