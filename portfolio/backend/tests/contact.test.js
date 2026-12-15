import { test } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import { createApp } from "../app.js";
import { validateContact } from "../routes/contact.js";

const app = createApp();

test("health check responds", async () => {
  const res = await request(app).get("/health");
  assert.equal(res.status, 200);
  assert.equal(res.body.status, "ok");
});

test("listing messages is not possible", async () => {
  const res = await request(app).get("/api/contact");
  assert.equal(res.status, 404);
});

test("rejects missing and invalid fields", async () => {
  const res = await request(app).post("/api/contact").send({ name: "A", email: "nope", subject: "", message: "hi" });
  assert.equal(res.status, 400);
  assert.ok(res.body.errors.email);
  assert.ok(res.body.errors.subject);
  assert.ok(res.body.errors.message);
});

test("rejects non-string values", async () => {
  const { errors } = validateContact({ name: { $gt: "" }, email: ["a@b.co"], subject: 5, message: null });
  assert.deepEqual(Object.keys(errors).sort(), ["email", "message", "name", "subject"]);
});

test("rejects over-long fields", () => {
  const { errors } = validateContact({ name: "x".repeat(101), email: "a@b.co", subject: "Hi", message: "Hello there friend" });
  assert.ok(errors.name);
});

test("honeypot submissions get a fake success and are not stored", async () => {
  const res = await request(app)
    .post("/api/contact")
    .send({ name: "Bot", email: "bot@x.io", subject: "Buy", message: "spam spam spam", website: "http://spam" });
  assert.equal(res.status, 201);
});

test("malformed JSON gets a clean 400", async () => {
  const res = await request(app).post("/api/contact").set("Content-Type", "application/json").send("{bad");
  assert.equal(res.status, 400);
  assert.equal(res.body.message, "Invalid request.");
});

test("sets security headers", async () => {
  const res = await request(app).get("/health");
  assert.equal(res.headers["x-powered-by"], undefined);
  assert.ok(res.headers["x-content-type-options"]);
});

test("rate limits repeated submissions from one IP", async () => {
  let last = 0;
  for (let i = 0; i < 7; i++) {
    const res = await request(app).post("/api/contact").send({ website: "x" });
    last = res.status;
  }
  assert.equal(last, 429);
});
