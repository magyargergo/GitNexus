import { expect, it } from 'vitest';
import { value as value1 } from '../../src/coverage-proof-4262/sample-1';
import { value as value2 } from '../../src/coverage-proof-4262/sample-2';
import { value as value3 } from '../../src/coverage-proof-4262/sample-3';

it('checks three of the five coverage samples', () => {
  expect([value1, value2, value3]).toEqual([4, 5, 6]);
});
