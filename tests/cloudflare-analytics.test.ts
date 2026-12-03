import assert from "node:assert/strict";
import test from "node:test";
import { loadCloudflareBeacon } from "../lib/cloudflare-analytics";
import { siteConfig } from "../lib/config";
import { saveConsent } from "../lib/consent";

test("Cloudflare-only production configuration injects one beacon after consent", () => {
  const original = { ...siteConfig };
  const token = "a".repeat(32);
  const scripts: HTMLScriptElement[] = [];
  const doc = {
    getElementById: (id: string) => scripts.find(script => script.id === id),
    createElement(tag: string) {
      assert.equal(tag, "script");
      return { dataset: {} };
    },
    body: { appendChild: (script: HTMLScriptElement) => scripts.push(script) },
  } as unknown as Document;
  const load = (consent: boolean) => loadCloudflareBeacon(doc, consent, () => {});

  try {
    Object.assign(siteConfig, { analyticsEnabled: false, cloudflareEnabled: false, cloudflareToken: token });
    assert.equal(load(true), false);
    assert.equal(scripts.length, 0);

    Object.assign(siteConfig, { cloudflareEnabled: true, cloudflareToken: "" });
    assert.equal(load(true), false);
    assert.equal(scripts.length, 0);

    Object.assign(siteConfig, { cloudflareToken: token });
    assert.equal(load(false), false);
    assert.equal(scripts.length, 0);
    const consent = saveConsent({ analytics: true, advertising: false });
    assert.equal(load(consent.analytics), true);
    assert.equal(load(consent.analytics), true);
    assert.equal(scripts.length, 1);
    assert.equal(scripts[0].src, "https://static.cloudflareinsights.com/beacon.min.js");
    assert.deepEqual(JSON.parse(scripts[0].dataset.cfBeacon!), { token, spa: true });
  } finally {
    Object.assign(siteConfig, original);
  }
});
