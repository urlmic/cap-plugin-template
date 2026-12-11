const assert = require("node:assert/strict");
const { test } = require("node:test");
const cds = require("@sap/cds");

const { GET } = cds.test(__dirname);

test("the installed plugin affects reads only when enabled", async () => {
  const response = await GET("/odata/v4/probe/Items");
  assert.equal(response.status, 200);
  assert.deepEqual(response.data.value, [{ ID: 1 }]);
  assert.equal(
    response.headers["x-cap-plugin-template"],
    process.env.EXPECT_PLUGIN_HEADER === "true" ? "enabled" : undefined,
  );
});
