import { on } from "events";
import { defineConfig } from "mobilewright";

export default defineConfig({
  testDir: "./tests",
  platform: "android",
  reporter: [["html", { open: "never" }]],
  timeout: 900000,
  use: {
    screenshot: "on",    
  },
});
