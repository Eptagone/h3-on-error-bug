import { getValidatedQuery, H3, onError } from "h3";
import z from "zod";

const errorHandler: Parameters<typeof onError>[0] = (error, event) => {
    const instance = `${event.req.method} ${event.url.href}${event.url.search}`;
    if (error.status === 404) {
        const details = {
            status: error.status,
            title: "Not found",
            detail: "The specified resource was not found",
            instance,
        };

        return Response.json(details, {
            status: details.status,
            headers: {
                "Content-Type": "application/problem+json; charset=utf-8",
            },
        });
    } else if (error.status === 400) {
        const details = {
            status: error.status,
            title: "Bad request",
            instance,
            detail: z.prettifyError(error.data as any),
        };

        return Response.json(details, {
            status: details.status,
            headers: {
                "Content-Type": "application/problem+json; charset=utf-8",
            },
        });
    }

    const details = {
        status: error.status,
        title: error.statusText,
        detail: "Failed to process request",
        instance,
    };

    return Response.json(details, {
        status: details.status,
        headers: {
            "Content-Type": "application/problem+json; charset=utf-8",
        },
    });
};

const app = new H3({
    // Uncommenting this works
    // onError: errorHandler,
});

app.use(onError(errorHandler));

app.get("/", () => {
    return Response.json({ message: "Hello world" });
});

const schema = z.object({
    page: z.coerce.number().int().positive().default(1),
});

app.get("/search", async (event) => {
    const { page } = await getValidatedQuery(event, schema);
    return Response.json({ data: [], page });
});

export default app;
