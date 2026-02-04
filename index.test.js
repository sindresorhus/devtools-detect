import test from 'node:test';
import assert from 'node:assert/strict';

import {evaluateDevtools} from './index.js';

test('does not false-positive on tall-ish monitors (1920x1980 example)', () => {
	const result = evaluateDevtools({
		outerWidth: 1920,
		innerWidth: 1920,
		outerHeight: 1980,
		innerHeight: 1800,
	});

	assert.equal(result.isOpen, false);
	assert.equal(result.orientation, undefined);
});

test('detects horizontal devtools (docked to bottom)', () => {
	const result = evaluateDevtools({
		outerWidth: 1200,
		innerWidth: 1200,
		outerHeight: 900,
		innerHeight: 550,
	});

	assert.equal(result.isOpen, true);
	assert.equal(result.orientation, 'horizontal');
});

test('detects vertical devtools (docked to side)', () => {
	const result = evaluateDevtools({
		outerWidth: 1200,
		innerWidth: 750,
		outerHeight: 800,
		innerHeight: 800,
	});

	assert.equal(result.isOpen, true);
	assert.equal(result.orientation, 'vertical');
});
