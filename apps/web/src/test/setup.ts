import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// RTL only registers its own cleanup when `afterEach` is global; we run with `globals: false`.
afterEach(() => {
  cleanup();
});
