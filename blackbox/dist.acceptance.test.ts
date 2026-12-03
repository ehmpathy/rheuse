import { given, then, when } from 'test-fns';

import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT: string = join(__dirname, '..');

/**
 * .what = list every file under a dir, recursively, whose name fits a pattern
 * .why = the clamp compares src against dist file by file
 */
const listFilesDeep = (input: { dir: string; fits: RegExp }): string[] =>
  readdirSync(input.dir).flatMap((name) => {
    const path = join(input.dir, name);
    if (statSync(path).isDirectory()) {
      // hidden dirs (e.g. `src/.test/`) contain dev-only assets, never shipped
      if (name.startsWith('.')) return [];
      return listFilesDeep({ dir: path, fits: input.fits });
    }
    return input.fits.test(name) ? [path] : [];
  });

describe('dist', () => {
  given('the package was built', () => {
    when('dist is compared against src', () => {
      then(
        'every shipped src module, .ts and .tsx alike, has a dist .js',
        () => {
          // every non-test src module is part of the published package
          const modulesSrc = listFilesDeep({
            dir: join(ROOT, 'src'),
            fits: /^(?!.*\.test\.tsx?$).*\.tsx?$/,
          });
          expect(modulesSrc.length).toBeGreaterThan(0);

          // each must compile to dist, even an orphan no index reaches
          const modulesAbsent: string[] = [];
          for (const pathSrc of modulesSrc) {
            const pathDist = relative(join(ROOT, 'src'), pathSrc).replace(
              /\.tsx?$/,
              '.js',
            );
            if (!existsSync(join(ROOT, 'dist', pathDist)))
              modulesAbsent.push(pathDist);
          }
          expect(modulesAbsent).toEqual([]);
        },
      );

      then('no dist file ships an unrewritten `@/` alias', () => {
        const filesDist = listFilesDeep({
          dir: join(ROOT, 'dist'),
          fits: /\.js$/,
        });
        const filesWithAlias = filesDist
          .filter((path) =>
            /require\("@\/|from "@\//.test(readFileSync(path, 'utf8')),
          )
          .flatMap((path) => [relative(ROOT, path)]);
        expect(filesWithAlias).toEqual([]);
      });
    });
  });
});
