import { expect, test } from 'bun:test';

import { sortByRectArea } from './sortByRectArea.js';

test('orders nested measured targets before broad ancestor targets', () => {
  const root = { id: 'root', rect: { height: 800, width: 400 } };
  const child = { id: 'child', rect: { height: 80, width: 200 } };
  const edge = { id: 'child:before', rect: { height: 24, width: 200 } };

  expect(sortByRectArea([root, child, edge])).toEqual([edge, child, root]);
});
