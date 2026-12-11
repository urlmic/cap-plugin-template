import assert from "node:assert/strict";
import { test } from "node:test";
import { parseConfig } from "../../src/config";

test("missing config and missing enabled default to disabled", () => {
  assert.deepEqual(parseConfig(undefined), { enabled: false });
  assert.deepEqual(parseConfig({}), { enabled: false });
});

test("explicit boolean values are preserved", () => {
  assert.deepEqual(parseConfig({ enabled: true }), { enabled: true });
  assert.deepEqual(parseConfig({ enabled: false }), { enabled: false });
});

test("invalid configuration is rejected", () => {
  for (const value of [null, [], true, "enabled", { enabled: "false" }, { enabled: null }]) {
    assert.throws(() => parseConfig(value), TypeError);
  }
});
