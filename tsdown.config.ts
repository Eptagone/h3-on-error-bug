import { defineConfig } from "tsdown/config";

export default defineConfig((cliOptions) => ({
    minify: !cliOptions.watch,
    sourcemap: !!cliOptions.watch,
    env: {
        DEV: !!cliOptions.watch,
        PROD: !cliOptions.watch,
    },
}));
