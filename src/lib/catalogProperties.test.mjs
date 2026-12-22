import test from "node:test";
import assert from "node:assert/strict";
import { catalogProperties } from "./catalogProperties.ts";

test("the public catalogue keeps original cover and thumbnail URLs, including thumbnail-only listings", () => {
  const [latest, older] = catalogProperties([
    { public_id: "EB-1", title_image_thumb: "thumb-1.jpg", created_at: "2026-01-01" },
    {
      public_id: "EB-2", title_image_full: "cover-2.jpg", title_image_thumb: "thumb-2.jpg",
      updated_at: "2026-03-01", private_description: "Internal",
      show_prices: false, operations: [{ type: "sale", amount: 123, formatted_amount: "$123" }],
    },
  ]);
  assert.deepEqual([latest.public_id, older.public_id], ["EB-2", "EB-1"]);
  assert.equal(latest.title_image_full, "cover-2.jpg");
  assert.equal(latest.title_image_thumb, "thumb-2.jpg");
  assert.equal(older.title_image_thumb, "thumb-1.jpg");
  assert.ok(!("private_description" in latest));
  assert.equal(latest.operations[0].type, "sale");
  assert.equal(latest.operations[0].amount, undefined);
  assert.equal(latest.operations[0].formatted_amount, undefined);
});
