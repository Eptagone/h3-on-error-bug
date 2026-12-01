import app from "@/app";
import { expect, test } from "vitest";

test("Search without page", async () => {
    const url = new URL("http://localhost/search");
    const request = new Request(url);
    const response = await app.request(request);

    expect(response.status).toBe(200);
    expect(response.headers.get("Content-Type")).toContain("application/json");
});

test("Search with page", async () => {
    const url = new URL("http://localhost/search");
    url.searchParams.set("page", "21");
    const request = new Request(url);
    const response = await app.request(request);

    expect(response.status).toBe(200);
    expect(response.headers.get("Content-Type")).toContain("application/json");
});

test("Search with invalud page", async () => {
    const url = new URL("http://localhost/search");
    url.searchParams.set("page", "test");
    const request = new Request(url);
    const response = await app.request(request);

    expect(response.status).toBe(400);
    expect(response.headers.get("Content-Type")).toContain("application/problem+json");
});
