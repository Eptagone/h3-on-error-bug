# H3 onError bug

The onError middleware doesn't catch 404 errors. The handler only works when using the global onError option.

## Getting started

```bash
# Install dependencies
pnpm install
# Run tests
pnpm run test
# Or run the project and test in browser
pnpm run dev
```

## Context

404 errors should return this

```json
{
    "status": 404,
    "title": "Not found",
    "detail": "The specified resource was not found",
    "instance": "GET http://localhost:3000/404"
}
```

But it's returning this because the onError middleware is ignoring 404

```json
{
    "status": 404,
    "message": "Cannot find any route matching [GET] http://localhost:3000/404"
}
```
