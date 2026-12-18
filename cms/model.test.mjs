import test from "node:test";
import assert from "node:assert/strict";
import { cleanValue, pagePath, validPage } from "../src/lib/studio/model.ts";
import { readAccessFile } from "../src/lib/studio/accessFile.ts";
import {
  mexicoToUtc,
  mexicoLocal,
  monthlyDraft,
  newsletterHtml,
} from "../src/lib/studio/marketing.ts";

test("editor rejects unsafe media and link URLs, allows local and HTTPS resources", () => {
  for (const url of [
    "javascript:alert(1)",
    "//evil.example/image",
    "data:text/html,test",
    "/\\evil.example",
  ])
    assert.throws(() => cleanValue("image", url));
  assert.equal(cleanValue("image", "/assets/image.png"), "/assets/image.png");
  assert.equal(
    cleanValue("link", "https://www.cervantesbienesraices.com/"),
    "https://www.cervantesbienesraices.com/",
  );
});
test("only registered public page paths can be edited", () => {
  assert.equal(pagePath("/en/"), "/en");
  assert.equal(validPage("/en"), true);
  assert.equal(validPage("/admin"), false);
  assert.equal(validPage("/property/EB-123"), false);
});
test("access notes preserve passwords and support French and Spanish formats", () => {
  const password = "Phrase:with#symbols";
  const email = "contact@example.com";
  assert.deepEqual(
    readAccessFile(`Email : ${email}\nMot de passe : ${password}`),
    { email, password },
  );
  assert.deepEqual(
    readAccessFile(
      `Adresse email — copier uniquement la ligne suivante :\r\n${email}\r\n\r\nMot de passe — copier uniquement la ligne suivante :\r\n${password}`,
    ),
    { email, password },
  );
  assert.deepEqual(
    readAccessFile(
      `Correo electrónico: ${email}\nContraseña inicial: ${password}`,
    ),
    { email, password },
  );
  assert.throws(() =>
    readAccessFile(`Correo electrónico: ${email}\nSin clave`),
  );
});
test("Mexico City calendar uses local time consistently in summer and winter", () => {
  for (const local of [
    "2026-01-12T09:30",
    "2026-07-12T09:30",
    "2026-12-17T09:30",
  ]) {
    const utc = mexicoToUtc(local);
    assert.equal(utc.slice(11, 16), "15:30");
    assert.equal(mexicoLocal(utc), local);
  }
});
test("newsletter output escapes user content and excludes unsafe links", () => {
  const campaign = monthlyDraft("2027-01");
  campaign.body = "<script>alert(1)</script>";
  campaign.ctaUrl = "javascript:alert(1)";
  const html = newsletterHtml(campaign);
  assert.ok(html.includes("&lt;script&gt;"));
  assert.ok(!html.includes("<script>"));
  assert.ok(!html.includes("javascript:alert"));
});

test("rich newsletter keeps formatting and discards executable content", async () => {
  const { sanitizeNewsletterHtml } =
    await import("../src/lib/studio/marketing.ts");
  const sanitized = sanitizeNewsletterHtml(
    '<p onclick="alert(1)"><strong>Inversión</strong><script>alert(1)</script><a href="javascript:alert(2)">Bad</a><a href="https://example.com/">Link</a></p>',
  );
  assert.equal(
    sanitized,
    '<p><strong>Inversión</strong>Bad<a href="https://example.com/">Link</a></p>',
  );
});
