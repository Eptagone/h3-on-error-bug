import app from "@/app";
import { expect, test } from "vitest";

test("Homepage", async () => {
    const request = new Request("http://localhost/");
    const response = await app.request(request);

    expect(response.status).toBe(200);
    expect(response.headers.get("Content-Type")).toContain("application/json");
});
