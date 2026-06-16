import process from 'node:process';
import test from 'ava';
import {createSupportsColor} from '../source/vendor/supports-color/index.js';

const originalEnv = {...process.env};

test.afterEach(() => {
	for (const key of Object.keys(process.env)) {
		delete process.env[key];
	}

	Object.assign(process.env, originalEnv);
});

test('FORCE_COLOR level overrides COLORTERM truecolor detection', t => {
	process.env.COLORTERM = 'truecolor';

	process.env.FORCE_COLOR = '1';
	t.deepEqual(createSupportsColor({isTTY: true}), {
		level: 1,
		hasBasic: true,
		has256: false,
		has16m: false,
	});

	process.env.FORCE_COLOR = '2';
	t.deepEqual(createSupportsColor({isTTY: true}), {
		level: 2,
		hasBasic: true,
		has256: true,
		has16m: false,
	});
});
