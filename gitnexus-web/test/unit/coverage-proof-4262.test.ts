import { expect, it } from 'vitest';
import { value as value1 } from '../../src/coverage-proof-4262/sample-1';
import { value as value2 } from '../../src/coverage-proof-4262/sample-2';
import { value as value3 } from '../../src/coverage-proof-4262/sample-3';
import { value as value4 } from '../../src/coverage-proof-4262/sample-4';

it('checks four of the five coverage samples', () => {
  expect([value1, value2, value3, value4]).toEqual([4, 5, 6, 7]);
});
