const request = require("supertest");
const app = require("../src/app");

describe("API Tests", () => {
  test("GET /ping", async () => {
    const res = await request(app).get("/ping");
    expect(res.statusCode).toBe(200);
    expect(res.body.msg).toBe("pong");
  });

  test("GET /hello", async () => {
    const res = await request(app).get("/hello");
    expect(res.body.msg).toBe("hello world");
  });

  test("GET /sum", async () => {
    const res = await request(app).get("/sum");
    expect(res.body.result).toBe(4);
  });
});