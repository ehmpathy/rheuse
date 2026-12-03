# F01 · rheuse is a public npm package

## .the fork

the `provision-github.bad-practice.implicit-package-privacy` practice added `"private": true` to `package.json`. the publish workflow runs `npm publish --access public`, which npm refuses for a private package.

- **A**: keep `private`. rheuse becomes an internal-only repo; the publish workflow is dead weight
- **B**: remove `private` (or set `"private": false`, explicit). the publish workflow works as before

## .taken

B, set explicit `"private": false`. reasons:

- commit `f2c6854` is `fix(deps): update deps for standalone publication`, then `v1.0.0` released
- `package.json` carries `files: ["/dist"]`, `keywords`, `license: MIT`, `main`: the shape of a published package
- `.publish-npm.yml` publishes with `--access public`
- the practice name says *implicit* privacy is the bad practice, so an explicit `false` satisfies it as well as `true`

## .rework

clean. one field in `package.json`, no caller depends on it.

## .confidence

85%. why not higher: i have not read npmjs.com to confirm `rheuse` exists there, and the practice may intend org repos to default private.

## .where

`package.json:5`, applied in stone 3.3 (cicd defects, hazard H6).

## .verdict

confirmed by the director (seed S1). applied in stone 3.3.
