import { given, then, when } from 'test-fns';

describe('Primitive', () => {
  given('a component module written as .tsx', () => {
    when('jest looks it up by its extensionless path', () => {
      then('it finds the .tsx file', () => {
        // a path lookup only: a full require would load react-native's flow sources, which jest does not transform
        expect(require.resolve('./Primitive')).toMatch(/Primitive\.tsx$/);
      });
    });
  });
});
