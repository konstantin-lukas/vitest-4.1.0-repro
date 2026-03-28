import { defineVitestProject } from "@nuxt/test-utils/config";
import { defineConfig } from "vitest/config";

export default defineConfig({
    test: {
        projects: [
            await defineVitestProject({
                test: {
                    name: "unit",
                    include: ["tests/**/*.test.ts"],
                    environment: "node",
                },
            }),
        ],
    },
});
