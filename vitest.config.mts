import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";

const DOM_TS_TESTS = [
  "src/app/__tests__/csp.test.ts",
  "src/app/__tests__/feed.test.ts",
  "src/lib/__tests__/xml.test.ts",
];

export default defineConfig({
  plugins: [tsconfigPaths(), react()],
  test: {
    globals: false,
    projects: [
      {
        extends: true,
        test: {
          name: "node",
          environment: "node",
          include: ["src/**/*.test.ts"],
          exclude: DOM_TS_TESTS,
        },
      },
      {
        extends: true,
        test: {
          name: "dom",
          environment: "jsdom",
          setupFiles: ["./vitest.setup.ts"],
          include: ["src/**/*.test.tsx", ...DOM_TS_TESTS],
        },
      },
    ],
  },
});
