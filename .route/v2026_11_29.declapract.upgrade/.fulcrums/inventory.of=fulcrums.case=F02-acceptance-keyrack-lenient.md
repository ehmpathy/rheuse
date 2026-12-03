# F02 · source the acceptance keyrack lenient

## .the fork

`jest.acceptance.prepare.ts` (new, from the practice) sources keyrack `strict`. the repo keyrack extends the bhrain `driver` + `reviewer` role keyracks, which declare `OPENROUTER_API_KEY` for `env.test`. strict mode refuses the run while that key is absent.

- **A**: keep `strict`; a human sets `OPENROUTER_API_KEY` for `ehmpath/test` locally and as a github secret
- **B**: `lenient`, as `jest.integration.prepare.ts` already does

## .taken

B. no suite in this repo reads an llm key; strict mode here guards keys for agent tools, not for tests. `useKeyrack` still forces `strict` wherever the repo declares aws auth (`src/.test/useKeyrack.ts:261`), so the safety the strict call exists for is kept.

## .rework

clean. one argument in one file.

## .confidence

80%. why not higher: the practice may set `strict` on purpose for acceptance, so that ci fails loud on any absent secret. if so, A is the intended path, and the fix belongs upstream (split agent-role keys from test keys).

## .where

`jest.acceptance.prepare.ts:48`, stone 3.1, defect D6.

## .verdict

confirmed by the director (seed S1).
