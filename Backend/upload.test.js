const test = require("node:test");
const assert = require("node:assert/strict");
const { S3Client } = require("@aws-sdk/client-s3");
const http = require("node:http");
const { once } = require("node:events");

test("register, log in and upload an audio clip", async t => {
  const listen = http.Server.prototype.listen;
  let server;
  t.mock.method(http.Server.prototype, "listen", function () {
    server = this;
    return listen.call(this, 0, "127.0.0.1");
  });
  const send = t.mock.method(S3Client.prototype, "send", async () => ({}));
  require("./index");
  t.after(() => server.close());
  await once(server, "listening");
  const api = "http://127.0.0.1:" + server.address().port + "/api";
  const account = { username: "test", email: "test@example.test", password: "example" };
  const post = path => fetch(api + path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(account),
  });
  assert.equal((await post("/register")).status, 200);
  const { id } = await (await post("/login")).json();
  assert.ok(id);
  const data = new FormData();
  data.set("userId", id);
  const upload = () => fetch(api + "/upload", { method: "POST", body: data });
  assert.equal((await upload()).status, 400);
  assert.equal(send.mock.callCount(), 0);
  data.set("audioFile", new Blob(["clip"], { type: "audio/mpeg" }), "clip.mp3");
  const response = await upload();
  assert.equal(response.status, 200);
  assert.match((await response.json()).fileUrl, /-clip\.mp3$/);
  assert.equal(send.mock.callCount(), 1);
  assert.equal(send.mock.calls[0].arguments[0].input.Body.toString(), "clip");
});
