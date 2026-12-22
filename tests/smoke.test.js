const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

test("NexiaBiz index.html exists", () => {
  const file = path.join(__dirname, "..", "index.html");
  assert.equal(fs.existsSync(file), true);
});

test("NexiaBiz package.json exists", () => {
  const file = path.join(__dirname, "..", "package.json");
  assert.equal(fs.existsSync(file), true);
});

test("NexiaBiz package.json contains test script", () => {
  const file = path.join(__dirname, "..", "package.json");
  const pkg = JSON.parse(fs.readFileSync(file, "utf8"));
  assert.equal(pkg.scripts.test, "node --test");
});
test("HTML contains essential structure", () => {
  const html = require("node:fs")
    .readFileSync("index.html", "utf8");

  assert.match(html, /<!doctype html>/i);
  assert.match(html, /<head\b[^>]*>/i);
  assert.match(html, /<body\b[^>]*>/i);
  assert.match(html, /<\/html>/i);
});

test("Essential navigation elements exist", () => {
  const html = require("node:fs")
    .readFileSync("index.html", "utf8");

  assert.match(html, /id="nav"/);
  assert.match(html, /id="menuToggle"/);
  assert.match(html, /id="home"/);
  assert.match(html, /id="admin"/);
});
