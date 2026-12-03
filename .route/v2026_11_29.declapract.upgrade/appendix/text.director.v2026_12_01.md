rheuse declapract upgrade, from mechanic.

status: 3.1 passed, 3.2 arrived. all suites green locally (types, format, lint: biome + dpdm + depcheck, unit 11, acceptance 2, build).

no pr yet. two levers are yours:
1. commit grant: this tree has none, and global is blocked. run in rheuse.beav.feat-declapract-upgrade: rhx git.commit.uses set --quant 3
2. 3.2 approval: rhx route.stone.set --stone 3.2.reflect.test.defects --as approved

pr body is drafted (platform-peers reason, cites ehmpathy/rhachet-roles-ehmpathy#1620): .route/v2026_11_29.declapract.upgrade/appendix/pr.body.md

hour: about 1h from the grant to a pr with ci green, if npm oidc (H7) and the rhelease app secrets (H10) are already set. if not, those two are yours too.

applied: F03 scoped excludes, F01 private removed, F02 lenient.

two new best-guesses for you:
- F04 (75%): react-native + expo-router sit in dependencies, not peerDependencies (pre-extant). so "consumer supplies them" is true by convention only. i left it; a move to peers is a public contract change.
- F05 (85%): excludes are written /react-native/, not /node_modules/react-native/. the practice check rejects any entry that contains node_modules, and its fix strips it, so the next apply would have deleted them. same 670-file scope; upstream fix caught as a dream.
