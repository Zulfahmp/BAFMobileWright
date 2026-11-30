import { on } from 'events';
import { defineConfig } from 'mobilewright';

export default defineConfig({
  testDir: "./tests",
  platform: "android",
  reporter: [['html', { open: 'never' }]],
  use:{
    screenshot: 'on',
  }
});
