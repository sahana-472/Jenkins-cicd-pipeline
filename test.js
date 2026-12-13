
const test = require('node:test');
const assert = require('node:assert');

test('Application should load successfully', () => {
    const server = require('./app');
    assert.ok(server);
});
