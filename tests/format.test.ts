import assert from "node:assert/strict";
import test from "node:test";

import { buildWhatsAppLink, formatPrice } from "../lib/format.ts";

test("formatPrice memakai format rupiah Indonesia", () => {
  assert.equal(formatPrice(12000), "Rp 12.000");
  assert.equal(formatPrice(0), "Rp 0");
});

test("buildWhatsAppLink memasukkan pesan yang terencode", () => {
  const url = buildWhatsAppLink("Halo, saya mau pesan Es Kopi Senja.");

  assert.ok(url.startsWith("https://wa.me/6281234567890?text="));
  assert.ok(url.includes("Halo%2C%20saya%20mau%20pesan%20Es%20Kopi%20Senja."));
});