import { defineConfig } from "@neon/config/v1";

export default defineConfig({
  auth: false,
  functions: {
    api: {
      name: "Demonic Compendium API",
      source: "functions/api.mjs",
    },
  },
  branch: (branch) => {
    if (branch.isDefault) {
      return {};
    }
    if (!branch.exists) {
      return { ttl: "7d" };
    }
    return {};
  },
});
