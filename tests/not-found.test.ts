import app from "@/app";
import { expect, test } from "vitest";

test("Not found", async () => {
    const request = new Request("http://localhost/404");
    const response = await app.request(request);

    expect(response.status).toBe(404);
    expect(response.headers.get("Content-Type")).toContain("application/problem+json");
});
