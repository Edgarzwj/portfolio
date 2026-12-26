import assert from 'node:assert/strict';
import test from 'node:test';
import { latestFrameQueue } from '../src/components/canvas/framePointerEvents.js';
import { visibleSegments } from '../src/components/canvas/corridor/visibleSegments.js';

test('a burst of mouse samples runs one pick with the latest coordinates per frame', () => {
    const picks = [];
    const frames = new Map();
    let key = 0;
    const queue = latestFrameQueue(
        point => picks.push(point),
        callback => { frames.set(++key, callback); return key; },
        id => frames.delete(id),
    );

    for (let x = 1; x <= 12; x++) queue.push({ x, y: 3 });
    assert.equal(frames.size, 1);
    const run = frames.get(1);
    frames.delete(1);
    run();
    assert.deepEqual(picks, [{ x: 12, y: 3 }]);

    queue.push({ x: 13, y: 3 });
    queue.flush();
    queue.push({ x: 14, y: 3 });
    queue.cancel();
    assert.deepEqual(picks, [{ x: 12, y: 3 }, { x: 13, y: 3 }]);
    assert.equal(frames.size, 0);
});

test('only visible corridor segments are active across boundaries and map jumps', () => {
    assert.deepEqual(visibleSegments(28, 80), [-1, 0]);
    assert.deepEqual(visibleSegments(11, 80), [-1, 0]);
    assert.deepEqual(visibleSegments(-10, 80), [0]);
    assert.deepEqual(visibleSegments(-45, 80), [0, 1]);
    assert.deepEqual(visibleSegments(-100, 80), [1]);
    assert.deepEqual(visibleSegments(-42, 80), [0, 1]);
});
