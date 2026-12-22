import assert from "node:assert/strict";
import test from "node:test";
import { selectHomeProperties } from "./homeProperties.ts";
import { fetchPropertyInventory } from "./easybrokerInventory.ts";

test("the featured section includes every published Valle sale across pages and uses its selling price", async (t) => {
  const listing = {
    title: "Casa",
    location: "Avándaro, Valle de Bravo, Estado de México",
    operations: [
      { type: "rental", formatted_amount: "$10,000 MXN" },
      { type: "sale", formatted_amount: "$5,000,000 MXN" },
    ],
  };
  const first = Array.from({ length: 8 }, (_, i) => ({ ...listing, public_id: String(i) }));
  const second = [
    first[0],
    { ...listing, public_id: "private-price", location: { city: "Valle de Bravo" }, show_prices: false },
    { ...listing, public_id: "rental", operations: [listing.operations[0]] },
    { ...listing, public_id: "another-city", location: "Valle de Bravo, Toluca, Estado de México" },
  ];
  const pages = [];
  t.mock.method(globalThis, "fetch", async (url) => {
    assert.deepEqual(url.searchParams.getAll("search[statuses][]"), ["published"]);
    const page = url.searchParams.get("page");
    pages.push(page);
    assert.ok(page === "1" || page === "2");
    return Response.json({
      content: page === "1" ? first : second,
      pagination: { next_page: page === "1" ? "https://api.easybroker.com/v1/properties?page=2" : null },
    });
  });
  const { content } = await fetchPropertyInventory(8, ["published"]);
  const { valleSales } = selectHomeProperties(content);
  assert.deepEqual(pages, ["1", "2"]);
  assert.deepEqual(valleSales.map(({ id }) => id), [...first.map(({ public_id }) => public_id), "private-price"]);
  assert.equal(valleSales[0].price, "$5,000,000 MXN");
  assert.equal(valleSales.at(-1).price, undefined);
});

test("an incomplete inventory is reported as a failure", async (t) => {
  t.mock.method(globalThis, "fetch", async (url) =>
    url.searchParams.get("page") === "1"
      ? Response.json({ content: [], pagination: { next_page: 2 } })
      : new Response(null, { status: 503 })
  );
  await assert.rejects(fetchPropertyInventory(50, ["published"]), /EasyBroker/);
});
